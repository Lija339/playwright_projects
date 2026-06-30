import { expect, Locator, Page } from "@playwright/test";
export class validateurl {
    page:Page
    message:Locator
    constructor(page:Page) {

        this.page = page
        this.message = page.locator(".complete-header")
    }
    async verifyUrl()
    {
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
    }
    async messageverify()
    {
const msg =await this.message.textContent()
    console.log(msg)
    }
}
    