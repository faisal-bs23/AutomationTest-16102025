import { Page, expect } from '@playwright/test';

export class SignupPage {
    constructor(private page: Page) {}

    async fillAccountDetails() {
        const accountInfo = this.page.locator('b:has-text("Enter Account Information")');
        await expect(accountInfo).toBeVisible();

        await this.page.check('#id_gender1');

        await this.page.fill('#password', 'SecurePass123!');

        await this.page.waitForSelector('#days', { state: 'visible' });
        await this.page.selectOption('#days', { value: '3' });

        await this.page.waitForSelector('#months', { state: 'visible' });
        await this.page.selectOption('#months', { value: '6' });

        await this.page.waitForSelector('#years', { state: 'visible' });
        await this.page.selectOption('#years', { value: '1995' });

        await this.page.check('#newsletter');
        await this.page.check('#optin');
    }

    async fillAddressDetails(data: any) {
        await this.page.fill('#first_name', data.firstName);
        await this.page.fill('#last_name', data.lastName);
        await this.page.fill('#company', data.company);
        await this.page.fill('#address1', data.address1);
        await this.page.fill('#address2', data.address2);

        await this.page.waitForSelector('#country', { state: 'visible' });
        await this.page.selectOption('#country', { label: data.country });

        await this.page.fill('#state', data.state);
        await this.page.fill('#city', data.city);
        await this.page.fill('#zipcode', data.zip);
        await this.page.fill('#mobile_number', data.mobile);
    }

    async submitAndVerify(name: string) {
        await this.page.click('button[data-qa="create-account"]');
        const accountCreated = this.page.locator('b:has-text("Account Created!")');
        await expect(accountCreated).toBeVisible();

        await this.page.click('a[data-qa="continue-button"]');
        const loggedInUser = this.page.locator(`a:has-text("Logged in as ${name}")`);
        await expect(loggedInUser).toBeVisible();
    }
}
