import {test,expect} from "@playwright/test"
import { title } from "node:process"
import { text } from "node:stream/consumers"
import { checkoutpage } from "../Pageobjectmodel/cartpage"
//const{test,expect}=require('@playwright/test')

test("saucedemo",async({page})=>{
await page.goto("https://www.saucedemo.com/")

const username = page.locator("#user-name")
await username.fill("standard_user")
await page.pause()
const password = page.locator("#password")
await password.fill("secret_sauce")
const login = page.locator("#login-button")
await login.click()
await page.pause()
const prodtitem =page.locator('.inventory_item_name')
await prodtitem.first().waitFor()
const pdtlistt = await prodtitem.allTextContents()
console.log(pdtlistt)
const pdt= page.locator('.inventory_item_description')
const pdtcount=await pdt.count()
console.log(pdtcount)
const pdtname = "Sauce Labs Bike Light" 
for(let i=0; i<pdtcount; i++)
{
if(await pdt.nth(i).locator('.inventory_item_name').textContent()==pdtname)
{
    console.log(await pdt.nth(i).locator('.inventory_item_name').textContent())
    await pdt.nth(i).locator("text=Add to cart").click()
     
}
}
await page.locator(".shopping_cart_link").click()

const checkoutpage1 = new checkoutpage(page)
checkoutpage1.navigatecartPage()


//await expect (page.locator(".inventory_item_name")).toHaveText('Sauce Labs Bike Light')
//await page.locator("#checkout").click()
//await page.locator('input[placeholder="First Name"]').fill("AAA")
//await page.locator('input[placeholder="Last Name"]').fill("BBB")
//await page.locator('input[placeholder="Zip/Postal Code"]').fill("35233")
//await page.locator('input[name="continue"]').click()
//await page.locator("#finish").click()
//await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
//const msg =await page.locator(".complete-header").textContent()
//console.log(msg)

//await page.pause()
})