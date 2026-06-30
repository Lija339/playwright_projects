// import { loginpage } from "./loginpage"
// import { cartpage } from "./cartpage"
// import { customerdetails } from "./customerdetails"
// import { validateurl } from "./validateurl"
// import { productpage } from "./productpage"
// import { Locator, Page } from "@playwright/test"
import { loginpage } from "../Pageobjectmodelts/loginpage"
import {cartpage} from "../Pageobjectmodelts/cartpage"
import {customerdetails} from "../Pageobjectmodelts/customerdetails"
import {productpage} from "../Pageobjectmodelts/productpage"
import{validateurl} from "../Pageobjectmodelts/validateurl"
import { Locator, Page } from "@playwright/test"
export class pagemanager {
    login: loginpage
    cart: cartpage
    pdtpage: productpage
    vv: customerdetails
    kk: validateurl
    page: Page
    constructor(page:Page) {
        this.page = page
        this.login = new loginpage(page)
        this.cart = new cartpage(page)
        this.pdtpage = new productpage(page)
        this.vv = new customerdetails(page)
        this.kk = new validateurl(page)
    }

    getloginpage() {
        return (this.login)
    }

    getcartpage() {
        return (this.cart)
    }

    getpdtpage() {
        return (this.pdtpage)
    }
    getcustomerdetails() {
        return (this.vv)
    }

    getvalidateurl() {
        return (this.kk)
    }
}

