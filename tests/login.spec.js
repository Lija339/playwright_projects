import {test,expect} from "@playwright/test"
const dataset = require('../testdata/validlogin.json')

test("valid_login using json",async({page})=>{
await page.goto("https://www.saucedemo.com/")

await page.locator("#user-name").fill(dataset.username)
await page.locator("#password").fill(dataset.password)
await page.locator("#login-button").click()
})