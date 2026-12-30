#!/usr/bin/env node

const puppeteer = require('puppeteer');
const path = require('path');

const args = process.argv.slice(2);

const url = args[0] || 'http://localhost:1313';
const output = args[1] || 'resume.pdf';
const outputPath = path.resolve(output);

(async () => {
    console.log(`Generating PDF from: ${url}`);
    console.log(`Output: ${outputPath}`);

    const browser = await puppeteer.launch({
        headless: 'new',
        args: [
            '--font-render-hinting=none',
            ...(process.env.CI ? ['--no-sandbox', '--disable-setuid-sandbox'] : [])
        ]
    });
    const page = await browser.newPage();

    // Force screen media so PDF keeps all colors, gradients, and backgrounds
    await page.emulateMediaType('screen');

    await page.setViewport({ width: 1024, height: 768 });
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

    // Wait for web fonts (Font Awesome + Devicon) to fully load
    await page.evaluateHandle('document.fonts.ready');

    // Wait for skill bar animations and remaining assets
    await new Promise(r => setTimeout(r, 2000));

    // Hide elements not needed in the PDF
    await page.evaluate(() => {
        document.querySelector('.footer')?.remove();
        document.querySelector('.translations-container')?.remove();
    });

    // Get wrapper width and resize viewport to match exactly
    const wrapperWidth = await page.evaluate(() => {
        return document.querySelector('.wrapper').offsetWidth;
    });
    await page.setViewport({ width: wrapperWidth, height: 768 });

    // Let layout settle after viewport change
    await new Promise(r => setTimeout(r, 500));

    // Measure wrapper content
    const dimensions = await page.evaluate(() => {
        const wrapper = document.querySelector('.wrapper');
        return {
            width: wrapper.scrollWidth,
            height: wrapper.scrollHeight
        };
    });

    // Single-page PDF with a white border around the content.
    // The border is baked into the page dimensions (no PDF margins)
    // to avoid rounding mismatches that could trigger a second page.
    const pad = 250;
    await page.pdf({
        path: outputPath,
        width: `${dimensions.width + pad * 2}px`,
        height: `${dimensions.height + pad * 2}px`,
        printBackground: true,
        margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' }
    });

    await browser.close();

    console.log(`PDF generated: ${outputPath} (${dimensions.width}x${dimensions.height}px content, ${pad}px border)`);
})();
