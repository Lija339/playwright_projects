# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: selenium.spec.js >> selenium
- Location: tests\selenium.spec.js:3:5

# Error details

```
Error: locator.check: Target page, context or browser has been closed
Call log:
  - waiting for locator('.checkbox')

```

# Test source

```ts
  1  | import test from "@playwright/test"
  2  | 
  3  | test("selenium", async ({page}) =>
  4  | {
  5  |  await page.goto("https://selenium.qabible.in/form-submit.php")
  6  |  await page.locator ('input[placeholder="First name"]').fill("f50vhi")
  7  |  await page.pause()
  8  |  await page.locator ('input[placeholder="Last name"]').fill("uf8it")
  9  |  await page.pause()
  10 |  await page.locator ('input[placeholder="Username"]').fill("e6yo1i")
  11 |  await page.pause()
  12 |  await page.locator ('input[placeholder="City"]').fill("rn7n7k")
  13 |  await page.pause()
  14 |  await page.locator ('input[placeholder="State"]').fill("ejvs3ui")
  15 |  await page.pause()
  16 |  await page.locator ('input[placeholder="Zip"]').fill("2j4pr9")
  17 |  await page.pause()
> 18 |  await page.locator ('.checkbox').check()
     |                                   ^ Error: locator.check: Target page, context or browser has been closed
  19 |  await page.pause()
  20 |  await page.locator ('.Submit form').click()
  21 |  await page.pause()
  22 | 
  23 | })
```