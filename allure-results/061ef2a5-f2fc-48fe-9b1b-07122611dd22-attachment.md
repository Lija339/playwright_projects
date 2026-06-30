# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.spec.js >> screensot
- Location: tests\screenshot.spec.js:3:5

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://selenium.qabible.in/javascript-alert.php", waiting until "load"

```

# Test source

```ts
  1  | import test from '@playwright/test'
  2  | 
  3  | test ('screensot',async({page})=>{
> 4  | await page.goto("https://selenium.qabible.in/javascript-alert.php")
     |            ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  5  | await page.screenshot({path:'screenshot.png'})
  6  | const clickme = page.locator(".btn.btn-warning")
  7  | await clickme.screenshot({path:'scrennshot1.png'})
  8  | })
  9  | 
  10 | 
```