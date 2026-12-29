const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = path.join(root, 'client');
const dst = path.join(root, 'www');

if (!fs.existsSync(src)) {
  throw new Error('client folder missing!');
}

fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });

const socketClient = path.join(
  root,
  'node_modules/socket.io/client-dist/socket.io.js'
);

if (!fs.existsSync(socketClient)) {
  throw new Error('Socket.IO browser bundle missing!');
}

const threeModule = path.join(
  root,
  'node_modules/three/build/three.module.js'
);

if (!fs.existsSync(threeModule)) {
  throw new Error('Three.js module missing!');
}

for (const base of [src, dst]) {
  fs.copyFileSync(
    socketClient,
    path.join(base, 'socket.io-client.js')
  );

  const vendor = path.join(base, 'vendor');
  fs.mkdirSync(vendor, { recursive: true });

  fs.copyFileSync(
    threeModule,
    path.join(vendor, 'three.module.js')
  );
}

console.log('LEGIT FIGHTERS web assets prepared successfully.');
