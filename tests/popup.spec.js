import test from "@playwright/test";

test("popup",async ({page}) =>{
await page.goto("https://selenium.qabible.in/javascript-alert.php")

const clickme = page.locator(".btn.btn-warning")
page.on('dialog',async dialog=>{
await page.waitForTimeout(4000)
await dialog.accept()  //await dialog.dismiss()
})
await clickme.click()
await page.pause()

})