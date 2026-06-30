import { Locator, Page } from "@playwright/test"

export class loginpage {
    username:Locator;
    password:Locator;
    login:Locator;
    page:Page
    constructor(page:Page) {
 this.page=page
        this.username = page.locator("#user-name")
        this.password = page.locator("#password")
        this.login = page.locator("#login-button")
       
    }

    async navigatePage() {
        await this.page.goto("https://www.saucedemo.com/")
    }

    async validatePage(uname:string,pwd:string) {
        await this.username.fill(uname)
        await this.password.fill(pwd)
        await this.login.click()
    }

}