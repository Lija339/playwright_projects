import {test,expect} from "@playwright/test"
// import { title } from "node:process"
// import { text } from "node:stream/consumers"
//import { loginpage } from "../Pageobjectmodel/loginpage"
import { pagemanager } from "../Pageobjectmodelts/pagemanager"
import testdata from "../utilsfolder/userdata.json"
const dataset = JSON.parse(JSON.stringify(testdata))
//import { loginpage } from "../Pageobjectmodel/loginpage"
//import { productpage } from "../Pageobjectmodel/productpage"
//import {cartpage} from "../Pageobjectmodel/cartpage"
//import { customerdetails } from "../Pageobjectmodel/customerdetails"
//import { validateurl } from "../Pageobjectmodel/validateurl"
//const{test,expect}=require('@playwright/test')
for(const dataset of testdata)
{
test(`saucedemo ${dataset.productname}`,async({page})=>{
const pm=new pagemanager(page)
const login = pm.getloginpage()
const pdtpage =pm.getpdtpage()
const pp=pm.getcartpage()
const vv =pm.getcustomerdetails()
const kk=pm.getvalidateurl()

//const login = new loginpage(page)
login.validatePage(dataset.username, dataset.password)
login.navigatePage()

//const pdtpage = new productpage(page)
await pdtpage.searchpdtandaddtocart(dataset.productname)
await pdtpage.navigatecart()

await page.pause()
//const pp=new cartpage(page)
await pp.validatecartt(dataset.productname)
await pp.checkout()
await page.waitForSelector('#first-name')
//const vv = new customerdetails(page)
await vv.enterCustomerde(dataset.firstname, dataset.lastname, dataset.zipcode)
//await vv.continuee()
await vv.finish()

//const kk = new validateurl(page)
await kk.verifyUrl()
await kk.messageverify()
//await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
//const msg =await page.locator(".complete-header").textContent()
//console.log(msg)

//await page.pause()
})
}