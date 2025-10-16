import { Page, expect } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) {}

    async verifyNewUserSignupVisible() {
        await expect(this.page.locator('h2:has-text("New User Signup!")')).toBeVisible();
    }

    async enterSignupDetails(name: string, email: string) {
        await this.page.fill('input[data-qa="signup-name"]', name);
        await this.page.fill('input[data-qa="signup-email"]', email);
        await this.page.click('button[data-qa="signup-button"]');
    }
}
