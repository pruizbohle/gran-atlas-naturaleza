'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {createHash} = require('node:crypto');

const root = path.resolve(__dirname, '../..');
const appId = 'com.elgranatlas.naturaleza.gmtest';
const appName = 'El Gran Atlas — GM Test';
const [buildArgument, revisionFlag] = process.argv.slice(2);
assert.ok(!revisionFlag || revisionFlag === '--ux01g', 'Opción de revisión desconocida');
const ux01g = revisionFlag === '--ux01g';
const versionName = '5.7.1';
const versionCode = 50701;
const originalCertificate = '1d7e322ea080008547d182a11570be4ae418354041cdb2c3943fe1a649a14b6d';
const alternateKey = process.env.ATLAS_GM_KEYSTORE;
const signingAlias = process.env.ATLAS_GM_KEY_ALIAS || 'atlas-gm';
const expectedCertificate = alternateKey ? process.env.ATLAS_GM_CERT_SHA256 : originalCertificate;
assert.ok(!alternateKey || ux01g, 'La firma GM privada solo se admite con --ux01g');
assert.ok(!alternateKey || /^[a-f0-9]{64}$/.test(expectedCertificate || ''), 'Falta la huella de la firma GM');
assert.ok(!alternateKey || process.env.ATLAS_GM_STORE_PASSWORD, 'Falta la contraseña del almacén GM');
assert.ok(buildArgument, 'Indica un directorio de compilación fuera del repositorio');
const buildDir = path.resolve(buildArgument);
const relativeDir = path.relative(root, buildDir);
assert.ok(relativeDir.startsWith('..'+path.sep), 'El directorio debe estar fuera del repositorio');
const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
assert.ok(sdk && fs.existsSync(path.join(sdk, 'platforms/android-35/android.jar')), 'Falta SDK Android 35');
assert.ok(fs.existsSync(path.join(sdk, 'build-tools/35.0.0/apksigner')), 'Falta build-tools 35.0.0');
assert.ok(!fs.existsSync(path.join(buildDir, 'android')), 'Usa un directorio de compilación sin un proyecto Android previo');
const javac = process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, 'bin/javac') : 'javac';
assert.match(execFileSync(javac,['-version'],{encoding:'utf8'}), /^javac 21[.\s]/, 'Activa un JDK 21 completo');
if(ux01g){
 const signingHome = process.env.ANDROID_USER_HOME;
 assert.ok(alternateKey || signingHome, 'Indica el almacén GM original o el almacén privado');
 const keystore = alternateKey || path.resolve(signingHome, 'debug.keystore');
 assert.ok(fs.existsSync(keystore), 'Falta el almacén de firma original de la APK GM');
 const keytool = process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, 'bin/keytool') : 'keytool';
 const certificate = execFileSync(keytool, [
  '-exportcert','-keystore',keystore,'-alias',alternateKey ? signingAlias : 'androiddebugkey',
  ...(alternateKey ? ['-storepass:env','ATLAS_GM_STORE_PASSWORD'] : ['-storepass','android'])
 ], {stdio:['ignore','pipe','pipe']});
 assert.equal(createHash('sha256').update(certificate).digest('hex'), expectedCertificate,
  'El certificado del almacén no coincide con la huella esperada');
}
fs.mkdirSync(buildDir, {recursive:true});

function run(command, args) {
 execFileSync(command, args, {cwd:buildDir, stdio:'inherit'});
}

for(const name of ['package.json','package-lock.json'])fs.copyFileSync(path.join(root,name),path.join(buildDir,name));
fs.cpSync(path.join(root,'android-native'),path.join(buildDir,'android-native'),{recursive:true});
fs.writeFileSync(path.join(buildDir,'capacitor.config.json'),JSON.stringify({
 appId, appName, webDir:'gm-web',
 server:{hostname:'localhost',androidScheme:'https'},
 android:{adjustMarginsForEdgeToEdge:'auto'}
},null,2)+'\n');
run('npm',['ci','--no-audit','--no-fund']);
run(process.execPath,[path.join(__dirname,'build-gm.cjs'),path.join(buildDir,'gm-web')]);
if(ux01g){
 const web = path.join(buildDir,'gm-web');
 const label = 'UX-01G · V5.7.1 Beta GM';
 const index = path.join(web,'index.html');
 fs.writeFileSync(index,fs.readFileSync(index,'utf8').replaceAll('MEC-09E · Preview GM', label));
 const script = path.join(web,'js','app.js');
 const source = fs.readFileSync(script,'utf8');
 const oldLabel = "gmElement('build-label').textContent='Partida GM · V'+document.querySelector('meta[name=\"atlas-version\"]').content+' Beta';";
 assert.ok(source.includes(oldLabel), 'Falta la etiqueta visible de revisión GM');
 fs.writeFileSync(script,source.replace(oldLabel,"gmElement('build-label').textContent="+JSON.stringify(label)+";"));
 const meta = path.join(web,'preview-mec09d.json');
 const metadata = JSON.parse(fs.readFileSync(meta,'utf8'));
 Object.assign(metadata,{label,androidVersionName:versionName,androidVersionCode:versionCode});
 fs.writeFileSync(meta,JSON.stringify(metadata,null,2)+'\n');
}

run('npx',['--no-install','cap','add','android']);
run('python3',[path.join(root,'scripts/install-atlas-export.py')]);
run('python3',[path.join(root,'scripts/configure-android-version.py')]);

const appGradle = path.join(buildDir,'android/app/build.gradle');
const gradleSource = fs.readFileSync(appGradle,'utf8');
assert.match(gradleSource,/compileSdk rootProject\.ext\.compileSdkVersion/);
fs.writeFileSync(appGradle,gradleSource.replace('compileSdk rootProject.ext.compileSdkVersion',
 'compileSdk rootProject.ext.compileSdkVersion\n    buildToolsVersion "35.0.0"'));
if(ux01g){
 const source = fs.readFileSync(appGradle,'utf8');
 fs.writeFileSync(appGradle,source.replace(/\bversionCode \d+/, 'versionCode '+versionCode)
  .replace(/\bversionName "[^"]+"/, 'versionName "'+versionName+'"'));
}

if(alternateKey){
 const app = fs.readFileSync(appGradle,'utf8');
 fs.writeFileSync(appGradle,app + `
android {
    signingConfigs {
        debug {
            storeFile file(System.getenv('ATLAS_GM_KEYSTORE'))
            storeType 'PKCS12'
            storePassword System.getenv('ATLAS_GM_STORE_PASSWORD')
            keyAlias System.getenv('ATLAS_GM_KEY_ALIAS') ?: 'atlas-gm'
            keyPassword System.getenv('ATLAS_GM_STORE_PASSWORD')
        }
    }
}
`);
}
const androidManifest = path.join(buildDir,'android/app/src/main/AndroidManifest.xml');
const manifestSource = fs.readFileSync(androidManifest,'utf8');
assert.match(manifestSource,/android:allowBackup="true"/);
fs.writeFileSync(androidManifest,manifestSource.replace('android:allowBackup="true"','android:allowBackup="false"'));

const gradle = process.env.ATLAS_GM_GRADLE || path.join(buildDir,'android/gradlew');
run(gradle,['--project-dir',path.join(buildDir,'android'),':app:assembleDebug','--no-daemon','--console=plain','--max-workers=2']);
const apk = path.join(buildDir,'android/app/build/outputs/apk/debug/app-debug.apk');
if(ux01g){
 const signer = path.join(sdk,'build-tools/35.0.0/apksigner');
 const signature = execFileSync(signer,['verify','--print-certs',apk],{encoding:'utf8'});
 assert.ok(signature.includes('certificate SHA-256 digest: '+expectedCertificate),
  'El artefacto generado no tiene la firma GM esperada');
}
console.log(apk);
