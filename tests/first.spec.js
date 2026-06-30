import test from "@playwright/test";

test("firsttext",async ({browser}) =>{

    browser.newContext()
    const context = await browser.newContext()
    context.newPage()
    const page =await context.newPage()
    await page.goto("https://www.amazon.in/")
    await page.pause()
    test 
})

test.skip("sampletxt",async ({page}) =>{
await page.goto("https://www.flipkart.com/")
})
