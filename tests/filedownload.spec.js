import { test, expect } from '@playwright/test';
import path from 'path';

test('file download', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/p/download-files_25.html');

  // 1. Enter text so the page generates the PDF link
  await page.locator('#inputText').fill('Playwright test file');
  await page.locator('#generatePdf').click();

  // 2. Start listening for the download event before clicking the link
  const downloadPromise = page.waitForEvent('download');

  // 3. Click to download file
  await page.locator('#pdfDownloadLink').click();

  // 4. Wait for download to complete and get the actual Download object
  const download1 = await downloadPromise;

  // 5. Join the current directory with the download directory
  const download3 = path.join(__dirname, '../download');

  // 6. Use download1 (the resolved object) to get the filename and save it
  const newfile = download1.suggestedFilename();
  console.log(newfile)
  const filepath = path.join(download3, newfile);

  await download1.saveAs(filepath);
  await page.waitForTimeout(3000);
});