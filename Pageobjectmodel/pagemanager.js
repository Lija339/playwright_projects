import { loginpage } from "./loginpage"
import { cartpage } from "./cartpage"
import { customerdetails } from "./customerdetails"
import { validateurl } from "./validateurl"
import { productpage } from "./productpage"
export class pagemanager {
    constructor(page) {
this.login = new loginpage(page)
this.cart = new cartpage(page)
this.pdtpage = new productpage(page)
this.vv = new customerdetails(page)
this.kk = new validateurl(page)
    }

    getloginpage()
    {
        return (this.login)
    }

    getcartpage()
    {
        return(this.cart)
    }

    getpdtpage()
    {
        return (this.pdtpage)
    }
    getcustomerdetails()
    {
        return(this.vv)
    }

    getvalidateurl()
    {
        return(this.kk)
    }
}

