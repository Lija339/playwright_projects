export class loginpage {
    constructor(page) {
 this.page=page
        this.username = page.locator("#user-name")
        this.password = page.locator("#password")
        this.login = page.locator("#login-button")
       
    }

    async navigatePage() {
        await this.page.goto("https://www.saucedemo.com/")
    }

    async validatePage(uname,pwd) {
        await this.username.fill(uname)
        await this.password.fill(pwd)
        await this.login.click()
    }

}