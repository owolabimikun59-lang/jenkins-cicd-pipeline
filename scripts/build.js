// "Build" step: copies the source into dist/ and writes build metadata.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(root, 'src'), path.join(dist, 'src'), { recursive: true });
fs.copyFileSync(path.join(root, 'package.json'), path.join(dist, 'package.json'));

const info = {
  name: 'jenkins-cicd-demo',
  builtAt: new Date().toISOString(),
  buildNumber: process.env.BUILD_NUMBER || 'local',
};
fs.writeFileSync(path.join(dist, 'build-info.json'), JSON.stringify(info, null, 2));

console.log('Build complete. Output in dist/');
