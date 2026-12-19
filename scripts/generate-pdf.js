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
        args: process.env.CI ? ['--no-sandbox', '--disable-setuid-sandbox'] : []
    });
    const page = await browser.newPage();

    // Force screen media so PDF keeps all colors, gradients, and backgrounds
    await page.emulateMediaType('screen');

    await page.setViewport({ width: 1024, height: 768 });
    await page.goto(url, { waitUntil: 'load', timeout: 15000 });

    // Wait for skill bar animations and remaining assets
    await new Promise(r => setTimeout(r, 2000));

    // Hide elements not needed in the PDF, remove body padding for tight capture
    await page.evaluate(() => {
        const footer = document.querySelector('.footer');
        if (footer) footer.style.display = 'none';

        const translations = document.querySelector('.translations-container');
        if (translations) translations.style.display = 'none';

        document.body.style.padding = '0';
        document.body.style.margin = '0';
        document.body.style.background = '#fff';
    });

    // Get wrapper width and resize viewport to match exactly
    const wrapperWidth = await page.evaluate(() => {
        return document.querySelector('.wrapper').offsetWidth;
    });
    await page.setViewport({ width: wrapperWidth, height: 768 });

    // Re-measure after viewport resize
    const dimensions = await page.evaluate(() => {
        const wrapper = document.querySelector('.wrapper');
        return {
            width: wrapper.scrollWidth,
            height: wrapper.scrollHeight
        };
    });

    // Single-page PDF matching the wrapper exactly
    await page.pdf({
        path: outputPath,
        width: `${dimensions.width}px`,
        height: `${dimensions.height + 1}px`,
        printBackground: true,
        margin: { top: 0, right: 0, bottom: 0, left: 0 }
    });

    await browser.close();

    console.log(`PDF generated: ${outputPath} (${dimensions.width}x${dimensions.height}px)`);
})();
