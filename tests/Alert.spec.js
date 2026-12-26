import { test, expect} from '@playwright/test';

test('test the Alert', async function({page}){
 await page.goto('https://testautomationpractice.blogspot.com/')
await page.waitForTimeout(2000)
await page.getByPlaceholder("Enter Name").fill("")
 await page.locator("//button[@fdprocessedid='km7tnr']").click()
 await page.waitForTimeout(2000)

})
