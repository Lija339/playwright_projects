// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout:40*1000,
  reporter:'html',
  expect:{timeout:50*1000},
  reporter:[
    ['list'],
    ['allure-playwright']],
 use: {
   headless:false
  },
})
  

