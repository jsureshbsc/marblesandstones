const sharp = require('sharp');
const fs = require('fs').promises;
const path = require('path');

async function generateIcons() {
    const sourceImage = 'logo.png'; // Your 512x512 logo
    const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
    const outputDir = 'images/icons/';
    
    await fs.mkdir(outputDir, { recursive: true });
    
    for (const size of sizes) {
        await sharp(sourceImage)
            .resize(size, size)
            .png()
            .toFile(path.join(outputDir, `icon-${size}x${size}.png`));
        
        console.log(`Generated ${size}x${size} icon`);
    }
    
    // Generate maskable icon (with padding)
    await sharp(sourceImage)
        .resize(512, 512)
        .extend({
            top: 64,
            bottom: 64,
            left: 64,
            right: 64,
            background: { r: 0, g: 0, b: 0, alpha: 0 }
        })
        .png()
        .toFile(path.join(outputDir, 'icon-maskable-512x512.png'));
    
    console.log('All icons generated!');
}

generateIcons().catch(console.error);