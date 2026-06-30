import test from "@playwright/test";

test("locators",async ({page}) =>{
await page.goto("https://www.saucedemo.com")
//normal locators
//await page.locator("#user-name").fill("standard_user")
//await page.pause()
//await page.locator("#password").fill("secret_sauce")
//await page.pause()
//await page.locator("#login-button").click()
//await page.pause()
//CSS syntax
//'tagname[attribute = 'Value']'
//await page.locator('input[placeholder="Username"]').fill("standard_user")
//await page.pause()
//await page.locator('input[placeholder="Password"]').fill("secret_sauce")
//await page.pause()
//await page.locator('.submit-button').click()
//await page.pause()
//xpath locator syntax
// '//tagname[@attribute="value"]

await page.locator('//input[@id="user-name"]').fill("standard_user")
await page.pause()
await page.locator('//input[@id="password"]').fill("secret_sauce")
await page.pause()
await page.locator('//input[@id="login-button"]').click()
await page.pause()

})



