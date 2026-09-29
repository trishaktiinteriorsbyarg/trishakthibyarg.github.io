// Brand icons and the default social image, cut from the original logo file.
// Run: node scripts/make-icons.mjs <path to logo.JPG>
import sharp from 'sharp';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const LOGO = process.argv[2];
if (!LOGO) {
  console.error('Usage: node scripts/make-icons.mjs <path to logo.JPG>');
  process.exit(1);
}

const meta = await sharp(LOGO).metadata();
// Icons use only the house-and-sun mark; the wordmark is illegible below ~128px.
const side = Math.round(meta.width * 0.22);
const mark = sharp(LOGO).extract({
  left: Math.round(meta.width * 0.48),
  top: Math.round(meta.height * 0.14),
  width: side,
  height: side,
});
await mark.clone().resize(512, 512, { fit: 'cover' }).png().toFile(join(root, 'public/icon-512.png'));
await mark.clone().resize(192, 192, { fit: 'cover' }).png().toFile(join(root, 'public/icon-192.png'));
await mark.clone().resize(180, 180, { fit: 'cover' }).png().toFile(join(root, 'public/apple-touch-icon.png'));
await mark.clone().resize(48, 48, { fit: 'cover' }).png().toFile(join(root, 'public/favicon-48.png'));
await sharp(LOGO).resize(1200, 630, { fit: 'cover', position: 'centre' }).jpeg({ quality: 84, mozjpeg: true }).toFile(join(root, 'src/assets/media/og-default.jpg'));
await sharp(LOGO).resize(1600).jpeg({ quality: 86, mozjpeg: true }).toFile(join(root, 'src/assets/media/logo-lockup.jpg'));
console.log('icons written');
