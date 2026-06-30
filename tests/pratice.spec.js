import {test,expect} from "@playwright/test";

test("pratice",async ({page}) =>{
await page.goto("https://selenium.qabible.in/index.php")
await page.pause()
//await page.locator(".nav-link").nth(1).click()
await page.locator('a[href="simple-form-demo.php"]').click()
await page.pause()
 const checkbox = page.locator('a[href="check-box-demo.php"]')
 await checkbox.click()
const singlecheck=page.locator('label[for="gridCheck"]')
await singlecheck.check()
console.log(await singlecheck.isChecked())
await expect(singlecheck).toBeChecked()
const singlecheckk=page.locator('label[for="gridCheck"]')
await singlecheckk.uncheck()
console.log(await singlecheckk.isChecked())


await page.pause()
const radiobutton = page.locator('a[href="radio-button-demo.php"]')
await radiobutton.click()
await page.pause()
const radiocheck=page.locator('input[id="inlineRadio2"]')
await radiocheck.check()
await page.pause()
})
