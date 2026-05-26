import { Page, expect } from "@playwright/test";

export class Checkoutpage {
    getSuccessText() {
        throw new Error("Method not implemented.");
    }
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // locators
    private cartButton = '.shopping_cart_link';
    private checkoutButton = '#checkout';
    private firstNameTextbox = '#first-name';
    private lastNameTextbox = '#last-name';
    private zipTextbox = '#postal-code';
    private continueButton = '#continue';
    private finishButton= `#finish`;

    // actions

    public async clickOnCartButton() {
        await this.page.locator(this.cartButton).click();
    }

    public async clickOnCheckoutButton() {
        // wait for button
        await this.page.locator(this.checkoutButton).waitFor();
        await this.page.locator(this.checkoutButton).click();
    }

    public async enterFirstnameTextbox(firstname: string) {
        await this.page.locator(this.firstNameTextbox).fill('Aditya');
    }

    public async enterLastnameTextbox(lastname: string) {
        await this.page.locator(this.lastNameTextbox).fill('Sharma');
    }

    public async enterZipCodeTextbox(zip: string) {
        await this.page.locator(this.zipTextbox).fill('120120');
    }

    public async clickOnContinueButton() {
        await this.page.locator(this.continueButton).click();
    }

    // NEW: validation method (important)
    public async verifyCheckoutPageLoaded() {
        await expect(this.page.locator(this.firstNameTextbox)).toBeVisible();
    }

    public async clickFinishButton() {
        await this.page.locator(this.finishButton).click();
    }
}