import { expect } from "@playwright/test"
import { Locator, Page } from "@playwright/test"
export class cartpage {
    cartitem:Locator;
    checkoutt:Locator;
    page:Page
    constructor(page:Page) {
 this.page=page
 this.cartitem = page.locator(".inventory_item_name")
 this.checkoutt= page.locator("#checkout")      
    }
    async validatecartt(expectedProduct:string) {
        //await expect (this.cartitem).toHaveText('Sauce Labs Bike Light')
        await expect (this.cartitem).toHaveText(expectedProduct)
    }
    async checkout()
    {
await this.checkoutt.click()
    }
}







