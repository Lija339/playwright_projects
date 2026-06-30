const{test,expect} =require('@playwright/test')
test("rough", async({page})=>{

await page.goto("https://selenium.qabible.in/index.php")

const inputform = await page.locator('//a[@href="simple-form-demo.php"]')
await inputform.click()
await page.pause
const checkboxdemo =await page.locator('//a[@href="check-box-demo.php"]')
await checkboxdemo.click()
await page.pause

const checkbox = await page.locator('//label[@for="gridCheck"]')
await checkbox.check()
console.log(await checkbox.isChecked())
const checkbox1 = await page.locator('//label[@for="gridCheck"]')
await checkbox1.uncheck()
console.log(await checkbox.isChecked())

const radiobutton1 = await page.locator('//a[@href="radio-button-demo.php"]')
await radiobutton1.click()
const male = await page.locator(".form-check-input").nth(0)
await male.check()

})

  