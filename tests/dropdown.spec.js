import {test} from "@playwright/test";

test("dropdown",async ({page}) =>{
await page.goto("https://selenium.qabible.in/select-input.php")

const selectinput = page.locator("#single-input-field" )
await selectinput.click()
await selectinput.selectOption("Red")
await page.pause()
})