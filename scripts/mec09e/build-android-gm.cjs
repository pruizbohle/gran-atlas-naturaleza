'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');

const root = path.resolve(__dirname, '../..');
const appId = 'com.elgranatlas.naturaleza.gmtest';
const appName = 'El Gran Atlas — GM Test';
const buildArgument = process.argv[2];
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
run('npx',['--no-install','cap','add','android']);
run('python3',[path.join(root,'scripts/install-atlas-export.py')]);
run('python3',[path.join(root,'scripts/configure-android-version.py')]);

const appGradle = path.join(buildDir,'android/app/build.gradle');
const gradleSource = fs.readFileSync(appGradle,'utf8');
assert.match(gradleSource,/compileSdk rootProject\.ext\.compileSdkVersion/);
fs.writeFileSync(appGradle,gradleSource.replace('compileSdk rootProject.ext.compileSdkVersion',
 'compileSdk rootProject.ext.compileSdkVersion\n    buildToolsVersion "35.0.0"'));
const androidManifest = path.join(buildDir,'android/app/src/main/AndroidManifest.xml');
const manifestSource = fs.readFileSync(androidManifest,'utf8');
assert.match(manifestSource,/android:allowBackup="true"/);
fs.writeFileSync(androidManifest,manifestSource.replace('android:allowBackup="true"','android:allowBackup="false"'));

const gradle = process.env.ATLAS_GM_GRADLE || path.join(buildDir,'android/gradlew');
run(gradle,['--project-dir',path.join(buildDir,'android'),':app:assembleDebug','--no-daemon','--console=plain','--max-workers=2']);
console.log(path.join(buildDir,'android/app/build/outputs/apk/debug/app-debug.apk'));
