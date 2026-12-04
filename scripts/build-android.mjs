import { access } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const androidDir = resolve(root, 'android');
const isWindows = process.platform === 'win32';
const gradleWrapper = resolve(androidDir, isWindows ? 'gradlew.bat' : 'gradlew');

async function exists(path) {
  try { await access(path); return true; } catch { return false; }
}

function run(command, args, cwd = root) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(command, args, { cwd, stdio: 'inherit', shell: isWindows });
    child.on('error', reject);
    child.on('exit', code => code === 0 ? resolvePromise() : reject(new Error(`${command} exited with code ${code}`)));
  });
}

if (!await exists(androidDir) || !await exists(gradleWrapper)) {
  console.error('Android project is not generated yet. Run: npm run android:add');
  console.error('Then install/configure Android Studio + Android SDK and run: npm run android:build');
  process.exit(2);
}

await run('npx', ['cap', 'sync', 'android']);
await run(gradleWrapper, ['assembleDebug'], androidDir);
console.log(`Debug APK build completed. Expected output: ${resolve(androidDir, 'app/build/outputs/apk/debug/app-debug.apk')}`);
