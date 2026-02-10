const {test, expect} = require('@playwright/test');



test ('Login', async ({browser, page})=>
{

    const userEmail = page.locator('#userEmail');
    const pass = page.locator('#userPassword');
    const loginButton = page.locator('[value = "Login"]');
    const cards = page.locator('.card-body b');
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await userEmail.fill("gnidan12345@gmail.com");
    await pass.fill("Qwerty12345");
    await loginButton.click();
    // await page.waitForLoadState('networkidle');

    //OR wait for locator

    await cards.first().waitFor();

    // console.log(await cards.first().textContent());
    // console.log(await cards.last().textContent());

   const titles = await cards.allTextContents();

   console.log(titles);
    



});



test('Page Playwright test',async ({page})=>
{
    
    await page.goto("https://google.com");
    //get title - put the assertion

    console.log(await page.title());
    await expect(page).toHaveTitle("Google");


});