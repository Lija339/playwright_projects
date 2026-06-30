import {test,expect} from "@playwright/test"

test("radiobutton",async({page})=>{
await page.goto("https://selenium.qabible.in/radio-button-demo.php")


const radiobuttonn = await page.locator('label[for="inlineRadio2"]')
console.log(await radiobuttonn.isChecked())
await radiobuttonn.check()
const singlecheck1=await page.locator('label[for="inlineRadio2"]')
console.log(await singlecheck1.isChecked())
await expect(singlecheck1).toBeChecked()
})