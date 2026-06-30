const{test,expect}=require('@playwright/test')
//test.describe.parallel('parallel execution',()=>{
    test.describe.serial('parallel execution',()=>{
test("frames",async({page})=>{
await page.goto("https://demoqa.com/frames")

const framepage =page.frameLocator('#frame1')
console.log(await framepage.locator('#sampleHeading').textContent())
await page.pause()
})

test ("@web mousehowering",async({page})=>{
await page.goto("https://selenium.qabible.in/index.php")
await page.locator('//a[@id ="others"]').hover()
await page.waitForTimeout(3000)

})



})