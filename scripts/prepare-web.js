const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dst = path.join(root, 'www');

const indexFile = path.join(root, 'index.html');

if (!fs.existsSync(indexFile)) {
  throw new Error('Root index.html missing!');
}

fs.rmSync(dst, { recursive: true, force: true });
fs.mkdirSync(dst, { recursive: true });

// Copy main frontend
fs.copyFileSync(indexFile, path.join(dst, 'index.html'));

// Copy Socket.IO browser client
const socketClient = path.join(
  root,
  'node_modules/socket.io/client-dist/socket.io.js'
);

if (!fs.existsSync(socketClient)) {
  throw new Error('Socket.IO browser bundle missing!');
}

fs.copyFileSync(
  socketClient,
  path.join(dst, 'socket.io-client.js')
);

// Copy Three.js module
const threeModule = path.join(
  root,
  'node_modules/three/build/three.module.js'
);

if (!fs.existsSync(threeModule)) {
  throw new Error('Three.js module missing!');
}

const vendor = path.join(dst, 'vendor');
fs.mkdirSync(vendor, { recursive: true });

fs.copyFileSync(
  threeModule,
  path.join(vendor, 'three.module.js')
);

// Copy available image assets
for (const file of ['icon-only.png', 'splash.png']) {
  const source = path.join(root, file);

  if (fs.existsSync(source)) {
    fs.copyFileSync(source, path.join(dst, file));
  }
}

console.log('LEGIT FIGHTERS web assets prepared successfully!');
