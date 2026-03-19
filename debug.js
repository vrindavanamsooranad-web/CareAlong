import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => {
    console.log(`PAGE LOG [${msg.type()}]:`, msg.text());
  });
  
  page.on('pageerror', error => {
    console.log(`PAGE ERROR:`, error.message);
  });
  
  page.on('requestfailed', request => {
    console.log(`REQUEST FAILED:`, request.url(), request.failure().errorText);
  });

  try {
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0', timeout: 10000 });
    console.log("HOMEPAGE LOADED");
    
    await page.goto('http://localhost:5173/login', { waitUntil: 'networkidle0', timeout: 10000 });
    console.log("LOGIN LOADED");

    await page.goto('http://localhost:5173/payment', { waitUntil: 'networkidle0', timeout: 10000 });
    console.log("PAYMENT LOADED");
  } catch (err) {
    console.error("DEBUG ERROR:", err.message);
  } finally {
    await browser.close();
  }
})();
