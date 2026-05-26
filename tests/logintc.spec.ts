import test, { chromium, expect } from "@playwright/test";
import { Loginpage } from "../pageobjects/loginpage";
import { Inventorypage } from "../pageobjects/addtocartpage";
import { Checkoutpage } from "../pageobjects/checkoutpage";

test('TC001 - Verify login with valid details', async ({ page }) => {

    var browser = await chromium.launch({ args: ['--start-maximized']});
    var context = await browser.newContext({ viewport: null, deviceScaleFactor: undefined});
    var page = await context.newPage(); 

    await page.goto('https://www.saucedemo.com/');

    var loginpage = new Loginpage(page);
    await loginpage.enterUsernameTextbox('visual_user');
    await loginpage.enterPasswordTextbox('secret_sauce');
    await loginpage.clickOnLoginButton();

    // wait for login success
    await page.waitForURL('**/inventory.html');

    var inventory = new Inventorypage(page);

    // correct method
    await inventory.clickOnSauceLabsBikeLight();

    var checkoutpage = new Checkoutpage(page);

    // go to cart
    await checkoutpage.clickOnCartButton();

    // wait for checkout button
    await page.locator('#checkout').waitFor();

    await checkoutpage.clickOnCheckoutButton();
    await checkoutpage.enterFirstnameTextbox('Mohit');
    await checkoutpage.enterLastnameTextbox('Rav');
    await checkoutpage.enterZipCodeTextbox('410410');
    await checkoutpage.clickOnContinueButton();
    await checkoutpage.clickFinishButton();

    var text = await page.locator('.complete-header').innerText();
    console.log(text);
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

    await page.waitForTimeout(2000);
});