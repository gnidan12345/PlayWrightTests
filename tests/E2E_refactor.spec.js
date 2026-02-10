const {test, expect} = require('@playwright/test');



test ('Login', async ({browser, page})=>


{
    const email = "gnidan12345@gmail.com";
    const productName = 'ADIDAS ORIGINAL';
    const products = page.locator('.card-body');
    const userEmail = page.getByPlaceholder('email@example.com');
    const pass = page.getByPlaceholder('enter your passsword');
    const loginButton = page.getByRole('button', {name:"Login"});
   
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await userEmail.fill("gnidan12345@gmail.com");
    await pass.fill("Qwerty12345");
    await loginButton.click();
    await page.waitForLoadState('networkidle');

     const cards = page.locator('.card-body b');

    //OR wait for locator

    await cards.first().waitFor();

    // console.log(await cards.first().textContent());
    // console.log(await cards.last().textContent());

   // const titles = await cards.allTextContents();

   // console.log(titles);

   //instaed of loop we use filtering 
        await page.locator(".card-body").filter({hasText:"ADIDAS ORIGINAL"})
   .getByRole("button",{name:"Add to Cart"}).click();


   // const count = await products.count();

   // //we get product title dinamicalyy
   // for(let i =0; i<count; ++i)
   // {
   // if(await products.nth(i).locator("b").textContent() === productName)
   //  {
   //     await products.nth(i).locator("text= Add To Cart").click();
   //     break;
   // }
   // }  
   
   await page.getByRole("listitem").getByRole("button", {name: "Cart"}).click();
   // await page.locator("[routerlink*='cart']").click();

       // wait until 1st element is loaded 
   await page.locator("div li").first().waitFor();


   expect(await page.getByText("ADIDAS ORIGINAL")).toBeVisible();
      //find locator based on text
   // const bool =page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible;
   // expect(bool).toBeTruthy();

   await page.getByRole("button", {name: "Checkout"}).click();
   // await page.locator("text= Checkout").click();

   await page.getByPlaceholder("Select Country").pressSequentially("ind", {delay:150});
   // await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay:150});

   await page.getByRole("button", {name: "India"}).nth(1).click();

   //select comuntry in dinamic dropdown
   // const dropdown = page.locator(".ta-results");
   // await dropdown.waitFor();
   // const optionsCount = await dropdown.locator("button").count();

   // for(let i = 0; i < optionsCount; i++){

   //    const text = await dropdown.locator("button").nth(i).textContent();
   //  if (text === " India"){
   //      await dropdown.locator("button").nth(i).click();
   //      break;

   //  }





   // }
 
   //checking email equals email login
await expect(page.locator(".user__name  [type='text']").first()).toHaveText(email);



//fill in other fields 

// await page.locator("(//input[@type='text'])[2]").fill('123');

// const nameCard = page.getByRole('textbox').nth(2);
// await nameCard.fill('card');

// await page.getByRole('textbox').nth(3).fill('123456');


// page.pause();

await page.getByText("Place Order ").click();
// await page.locator(".action__submit").click();




//verify we are on ThankYou Page

 await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();


//grab order Id

// const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
// console.log(orderId);



// await page.pause();


//    //select orders page
//    await page.locator("label[routerlink*='myorders']").click();


//    //wait until table with orders uploads
//    await page.locator('tbody').waitFor();

//    const orderIdColumn = page.locator('tr.ng-star-inserted th');


// //search for our orderId and click View button
//    for (let i = 0; i < await orderIdColumn.count(); i++)
// {
//    const rowOrderId = await orderIdColumn.nth(i).textContent();
//    if (orderId.includes(rowOrderId)){
//       await console.log(rowOrderId);
//       await page.locator('tbody tr button').first().click();
//       break;

//    }
// }

// //assertion to validate orderId 
// const orderIdDetailspage = await page.locator('.col-text.-main').textContent();

// expect(orderId.includes(orderIdDetailspage)).toBeTruthy();

// //    const rows = await page.locator('tbody tr');

// //    for(let i =0; i<await rows.contentFrame(); i++){

// //     //grab order ID
// //     const orderId =  await rows.nth(i).locator("th");
// //     if()
// //    }




});