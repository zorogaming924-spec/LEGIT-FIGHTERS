const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = path.join(root, 'client');
const dst = path.join(root, 'www');

fs.rmSync(dst, { recursive: true, force: true });
fs.mkdirSync(dst, { recursive: true });

const socketClient = path.join(root, 'node_modules/socket.io-client/dist/socket.io.min.js');

if (!fs.existsSync(socketClient)) {
  throw new Error('socket.io-client browser bundle missing; run npm install first.');
}

fs.copyFileSync(socketClient, path.join(src, 'socket.io-client.js'));
fs.copyFileSync(socketClient, path.join(dst, 'socket.io-client.js'));

const threeModule = path.join(root, 'node_modules/three/build/three.module.js');

if (!fs.existsSync(threeModule)) {
  throw new Error('Three.js module missing; run npm install first.');
}

for (const base of [src, dst]) {
  const vendor = path.join(base, 'vendor');
  fs.mkdirSync(vendor, { recursive: true });
  fs.copyFileSync(threeModule, path.join(vendor, 'three.module.js'));
}

fs.cpSync(src, dst, { recursive: true });

console.log('Prepared offline-capable web assets in www/.');
