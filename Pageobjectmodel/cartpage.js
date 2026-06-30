import { expect } from "@playwright/test"
export class cartpage {
    constructor(page) {
 this.page=page
 this.cartitem = page.locator(".inventory_item_name")
 this.checkoutt= page.locator("#checkout")      
    }
    async validatecartt(expectedProduct) {
        //await expect (this.cartitem).toHaveText('Sauce Labs Bike Light')
        await expect (this.cartitem).toHaveText(expectedProduct)
    }
    async checkout()
    {
await this.checkoutt.click()
    }
}







