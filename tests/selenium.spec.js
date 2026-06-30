import test from "@playwright/test"

test("selenium", async ({page}) =>
{
 await page.goto("https://selenium.qabible.in/form-submit.php")
 await page.locator ('input[placeholder="First name"]').fill("f50vhi")
 await page.pause()
 await page.locator ('input[placeholder="Last name"]').fill("uf8it")
 await page.pause()
 await page.locator ('input[placeholder="Username"]').fill("e6yo1i")
 await page.pause()
 await page.locator ('input[placeholder="City"]').fill("rn7n7k")
 await page.pause()
 await page.locator ('input[placeholder="State"]').fill("ejvs3ui")
 await page.pause()
 await page.locator ('input[placeholder="Zip"]').fill("2j4pr9")
 await page.pause()
 await page.locator ('.checkbox').check()
 await page.pause()
 await page.locator ('.Submit form').click()
 await page.pause()

})