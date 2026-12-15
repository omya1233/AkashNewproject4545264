import { test, expect } from '@playwright/test';
import path from 'path';

// File-upload using testdata for single file
test('single file upload using testdata', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Use '../testdata' if the testdata folder is at the project root level
  const filepath = path.join(__dirname, './testdata/Diversity_dataset.xlsx');

  await page.locator('#singleFileInput').setInputFiles(filepath);
  await page.getByText('Upload Single File').click();
  await page.waitForTimeout(2000);
});

// File-upload using testdata for multiple files
test('multiple file upload using testdata', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const filepath1 = path.join(__dirname, './testdata/Diversity_dataset.xlsx');
  const filepath2 = path.join(__dirname, './testdata/SYNOPSIS PROJET.docx');

  await page.locator('#multipleFilesInput').setInputFiles([filepath1, filepath2]);
  await page.getByText('Upload Multiple Files').click(); // Added .click()
  await page.waitForTimeout(2000);
});