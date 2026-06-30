import { Locator, Page } from "@playwright/test"

//import { expect } from "@playwright/test"
export class customerdetails {
    page:Page
    firstnamee:Locator
    lastnamee:Locator
    zipcodee:Locator
    continuee:Locator
    finishh:Locator
    constructor(page:Page) {
        this.page = page
        this.firstnamee = page.locator('input[placeholder="First Name"]')
        this.lastnamee = page.locator("#last-name")
        this.zipcodee = page.locator("#postal-code")
        this.continuee = page.locator("#continue")
        this.finishh = page.locator("#finish")

    }

    async enterCustomerde() {
        await (this.firstnamee).fill("AAA")
        await (this.lastnamee).fill("BBB")
        await (this.zipcodee).fill("35233")
        await this.continuee.click()

    }

    //async continuee() {
        //await this.continuee.click()
    //}
    async finish() {
        await this.finishh.click()
    }

}






