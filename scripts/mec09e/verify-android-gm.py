#!/usr/bin/env python3
"""Check the debug APK, its embedded GM build and the two native backup plugins."""
import csv
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
PACKAGE = 'com.elgranatlas.naturaleza.gmtest'
LABEL = 'El Gran Atlas — GM Test'
PREFIX = 'assets/public/'


def run(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True).stdout


def sha(data):
    return hashlib.sha256(data).hexdigest()


def verify(apk, web, build_tools, ux01g=False):
    badging = run(build_tools / 'aapt', 'dump', 'badging', apk)
    signature = run(build_tools / 'apksigner', 'verify', '--verbose', '--print-certs', apk)
    manifest = run(build_tools / 'aapt', 'dump', 'xmltree', apk, 'AndroidManifest.xml')
    assert 'android:sharedUserId' not in manifest
    authorities = re.findall(r'android:authorities[^\n]*?="([^"]+)"', manifest)
    assert authorities and all(authority.startswith(PACKAGE + '.') for authority in authorities)
    run(build_tools / 'zipalign', '-c', '-P', '16', '4', apk)
    version = json.loads((ROOT / 'package.json').read_text())['version']
    web_version = version
    if ux01g:
        version = '5.7.1'
    major, minor, patch = map(int, version.split('.'))
    code = major * 10000 + minor * 100 + patch
    assert f"package: name='{PACKAGE}' versionCode='{code}' versionName='{version}'" in badging
    assert f"application-label:'{LABEL}'" in badging and 'application-debuggable' in badging
    assert "sdkVersion:'23'" in badging and "targetSdkVersion:'35'" in badging
    dn = re.search(r'certificate DN: (.+)', signature).group(1)
    alternate = os.environ.get('ATLAS_GM_CERT_SHA256') if ux01g else None
    if not alternate:
        assert {part.strip() for part in dn.split(',')} == {'C=US', 'O=Android', 'CN=Android Debug'}, signature
    fingerprint = re.search(r'certificate SHA-256 digest: ([\da-f]+)', signature).group(1)
    expected_release = json.loads((ROOT / 'docs/android/signing-certificate.json').read_text())['sha256']
    assert fingerprint != expected_release
    if ux01g:
        assert fingerprint == (alternate or '1d7e322ea080008547d182a11570be4ae418354041cdb2c3943fe1a649a14b6d'), 'Firma GM diferente de la huella esperada'

    with ZipFile(apk, metadata_encoding='utf-8') as packed:
        assert packed.testzip() is None
        config = json.loads(packed.read('assets/capacitor.config.json'))
        assert config['appId'] == PACKAGE and config['appName'] == LABEL
        assert config['server'] == {'hostname': 'localhost', 'androidScheme': 'https'}
        index = packed.read(PREFIX + 'index.html').decode()
        assert 'gm-private.css' in index and 'mec09e-i18n.js' in index and 'rel="manifest"' not in index
        script = packed.read(PREFIX + 'js/app.js').decode()
        assert "const STORAGE_KEY='gran_atlas_v05_gm_mec09e';" in script and "gmLauncher.id='gm-open'" in script
        assert "const STORAGE_KEY='gran_atlas_v05';" not in script
        assert b'el-gran-atlas-gm-save' in packed.read(PREFIX + 'js/save-manager.js')
        data = json.loads(packed.read(PREFIX + 'preview-mec09d.json'))
        assert data['mode'] == 'gm' and data['version'] == web_version
        if ux01g:
            assert data['androidVersionName'] == version and data['androidVersionCode'] == code
            assert 'UX-01G · V5.7.1 Beta GM' in script and 'UX-01G · V5.7.1 Beta GM' in index
        names = set(packed.namelist())
        web_files = {name.relative_to(web).as_posix(): name for name in web.rglob('*') if name.is_file()}
        embedded = {n[len(PREFIX):] for n in names if n.startswith(PREFIX)}
        assert set(web_files) - embedded == {'.nojekyll'}
        assert embedded - set(web_files) == {'cordova.js', 'cordova_plugins.js'}
        assert all(packed.read(PREFIX + name) == b'' for name in embedded - set(web_files))
        for relative, file in web_files.items():
            if relative != '.nojekyll':
                assert sha(packed.read(PREFIX + relative)) == sha(file.read_bytes()), relative
        with (ROOT / 'docs/int-01/recursos-sha256.csv').open() as manifest:
            art = list(csv.DictReader(manifest))
            for row in art:
                assert sha(packed.read(PREFIX + row['ruta'])) == row['sha256'], row['ruta']
        main = None
        with tempfile.TemporaryDirectory() as tmp:
            for name in sorted(names):
                if not re.fullmatch(r'classes\d*\.dex', name):
                    continue
                contents = packed.read(name)
                descriptor = f'L{PACKAGE.replace(".", "/")}/MainActivity;'.encode()
                if descriptor not in contents:
                    continue
                dex = Path(tmp) / name
                dex.write_bytes(contents)
                disassembly = run(build_tools / 'dexdump', '-d', dex)
                main = next((section for section in disassembly.split('Class #') if descriptor.decode() in "\n".join(section.splitlines()[:5])), None)
                if main:
                    break
        assert main and main.count('registerPlugin') == 2
        assert 'AtlasImportPlugin' in main and 'AtlasExportPlugin' in main
        assert all(packed.read(PREFIX + f'gm-{item}.json') for item in ['intermedia', 'avanzada', 'final'])

    with apk.open('rb') as stream:
        apk_hash = hashlib.file_digest(stream, 'sha256').hexdigest()
    return {'appId': PACKAGE, 'appName': LABEL, 'versionName': version, 'versionCode': code,
            'buildRevision': data['sourceCommit'], 'bytes': apk.stat().st_size, 'sha256': apk_hash,
            'certificateSha256': fingerprint, 'certificateSubject': dn, 'verifiedWebFiles': len(web_files) - 1,
            'verifiedIntegratedWebP': len(art), 'compiledNativeBackupPlugins': ['AtlasImport','AtlasExport'],
            'minAndroidApi': 23, 'targetAndroidApi': 35, 'physicalAndroidVerified': False}


if __name__ == '__main__':
    sdk = Path(os.environ.get('ANDROID_HOME') or os.environ['ANDROID_SDK_ROOT'])
    apk_file, web_dir = map(Path, sys.argv[1:3])
    flags = sys.argv[3:]
    assert flags in ([], ['--ux01g']), 'Opción de revisión desconocida'
    report = verify(apk_file, web_dir, sdk / 'build-tools/35.0.0', bool(flags))
    print(json.dumps(report, ensure_ascii=False, indent=2))
