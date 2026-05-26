import { Page } from "@playwright/test";

export class Inventorypage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // correct locator
    private addBikeLight = '#add-to-cart-sauce-labs-bike-light';

    public async clickOnSauceLabsBikeLight() {
        await this.page.locator(this.addBikeLight).click();
    }
}