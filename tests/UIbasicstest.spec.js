//imports the Playwright Test module — a special test runner built by Microsoft for Playwright
const {test, expect} = require('@playwright/test');
const { text } = require('stream/consumers');


//The test function is used to define and run tests
// {browser,page} - global variables
test('Browser Context Playwright test',async ({browser})=>
{

    
    //create fresh browser
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator('#username');
    const signIn = page.locator('#signInBtn');
    const cardTitles = page.locator(".card-body a");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    console.log(await page.title());
    //fill method
    await username.fill("rahulshetty");
    await page.locator("[type$='password']").fill("learning");
    await page.locator('#signInBtn').click();
    console.log(await page.locator("[style*='block']").textContent());
    //assertion . check text is displayed
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.");
    
    //clean the content
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await signIn.click();

    //take 1st element from array
    //console.log(await page.locator(".card-body a").first().textContent());

    console.log(await cardTitles.nth(0).textContent());

     //to grab all titles
     //playwrite will not auto-wait here as it returns array with 0 elements 
    const allTitles =  await cardTitles.allTextContents();
  
    console.log(allTitles);

    //    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.");
});
    //

test('UI Controls', async ({page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const username = page.locator('#username');
const signIn = page.locator('#signInBtn');
const dropdown = page.locator('select.form-control');
const documentLink = page.locator("[href*='documents-request']");
await dropdown.selectOption('consult');
await page.locator('.radiotextsty').last().click();
await page.locator('#okayBtn').click();

//assertion
console.log((await page.locator('.radiotextsty').last()).isChecked());

await expect(page.locator('.radiotextsty').last()).toBeChecked();
await page.locator('#terms').click();

// await page.pause();

await expect(page.locator('#terms')).toBeChecked();
// await page.pause();
await page.locator('#terms').uncheck();
// expect false

//await is used only where action is required
expect(await page.locator('#terms').isChecked()).toBeFalsy();

await expect(documentLink).toHaveAttribute('class', 'blinkingText');

});




test('Child Window handl', async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const username = page.locator('#username');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const documentLink = page.locator("[href*='documents-request']");

//promise status pending, rejecting, dulfieled
const [newPage]= await Promise.all(
[
    context.waitForEvent('page'),//listen to any new page
    documentLink.click(),

])

const text = await newPage.locator(".red").textContent();
const arrayText = text.split("@");
const domain = arrayText[1].split(" ")[0];
console.log(domain);

await username.fill(domain);
// await page.pause();
// console.log(await username.textContent());
console.log(await username.inputValue());


})



test('Page Playwright test',async ({page})=>
{
    
    await page.goto("https://google.com");
    //get title - put the assertion

    console.log(await page.title());
    await expect(page).toHaveTitle("Google");


});