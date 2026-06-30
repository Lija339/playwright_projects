import { Locator, Page } from "@playwright/test"
export class productpage {
    itemname:Locator;
    itemdescription:Locator;
    shoppingcart:Locator;
    page:Page
    constructor(page:Page) {
        this.page = page
        this.itemname = page.locator('.inventory_item_name')
        this.itemdescription = page.locator('.inventory_item_description')
        this.shoppingcart = page.locator(".shopping_cart_link")
        
    }
    async searchpdtandaddtocart(pdtname:string) {
        await this.itemname.first().waitFor()
        const pdtlistt = await this.itemname.allTextContents()
        console.log(pdtlistt)
        const pdtcount = await this.itemname.count()
        console.log(pdtcount)
        //const pdtname = "Sauce Labs Bike Light"
        for (let i = 0; i < pdtcount; i++) {
            if (await this.itemdescription.nth(i).locator('.inventory_item_name').textContent() == pdtname) {
                console.log(await this.itemdescription.nth(i).locator('.inventory_item_name').textContent())
                await this.itemdescription.nth(i).locator("text=Add to cart").click()

            }
        
    }
}
    async navigatecart()
     {
        await this.shoppingcart.click()
    }

}










