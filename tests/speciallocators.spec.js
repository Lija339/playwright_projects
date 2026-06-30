import {test, expect} from "@playwright/test"

test ("speciallocators", async({page})=>{

await page.goto ("https://selenium.qabible.in/simple-form-demo.php")
await page.getByPlaceholder("Message").fill("Many Many Happy Return of the Day")


const checkboxdemo = page.getByText("Checkbox Demo")
await checkboxdemo.click()

const singlecheck = page.getByLabel("Click on this check box")
await singlecheck.click()

const radiobutton = page.getByRole("link", {name:"Radio Buttons Demo"})
await radiobutton.click()

const radiobutton1 = page.getByRole("radio",{name:"Male"} )
await radiobutton1.first().check()

const button = page.getByRole("button", {name:"Show Selected Value"})
await button.click()

const text =page.getByText("Radio button 'Male' is checked")
await expect (text).toBeVisible()

await page.pause()



})