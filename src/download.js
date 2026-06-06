import fs from 'node:fs/promises';

async function download() {
  const res = await fetch('https://i.imgur.com/aaGCuil.png');
  const buffer = await res.arrayBuffer();
  await fs.writeFile('/app/applet/src/assets/images/logo.png', Buffer.from(buffer));
  console.log('Downloaded logo.png');
}

download();
