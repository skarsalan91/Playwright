const {expect, test} = require ('@playwright/test')  //AutosuggestDropdown

test('Auto sugesstion dropdown', async function({page})  //Part 14

{

    await page.goto("https://www.redbus.in/")
    await page.locator("//input[@id='srcinput']").fill('Delhi')
    await page.waitForTimeout(2000)


})