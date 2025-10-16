import { Page, expect } from '@playwright/test';

export class HomePage {
    constructor(private page: Page) {}

    async navigate() {
        await this.page.goto('https://automationexercise.com/');
        await expect(this.page.locator('img[alt="Website for automation practice"]')).toBeVisible();
    }

    async clickSignupLogin() {
        await this.page.click('a[href="/login"]');
    }

    async goToProductsPage() {
        await this.page.click('a[href="/products"]');
    }
}
