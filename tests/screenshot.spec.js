import test from '@playwright/test'

test ('screensot',async({page})=>{
await page.goto("https://selenium.qabible.in/javascript-alert.php")
await page.screenshot({path:'screenshot.png'})
const clickme = page.locator(".btn.btn-warning")
await clickme.screenshot({path:'scrennshot1.png'})
})

