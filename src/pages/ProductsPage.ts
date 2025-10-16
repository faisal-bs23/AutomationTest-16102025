import { Page, expect } from '@playwright/test';

export class ProductsPage {
    constructor(private page: Page) {}

    async verifyAllProductsPage() {
        const allProductsHeader = this.page.locator('h2:has-text("All Products")');
        await expect(allProductsHeader).toBeVisible({ timeout: 10000 });
    }

    async searchProduct(title: string) {
        const searchInput = this.page.locator('#search_product');
        const searchButton = this.page.locator('#submit_search');

        await expect(searchInput).toBeVisible({ timeout: 5000 });
        await searchInput.fill(title);

        await expect(searchButton).toBeVisible({ timeout: 5000 });
        await searchButton.click();
    }

    async viewProduct(title: string, price: string) {
        const productCard = this.page.locator(`.productinfo:has-text("${title}")`).first();
        await productCard.scrollIntoViewIfNeeded();

        const viewButton = productCard.locator('a:has-text("View Product")');
        await viewButton.click();

        const productDetails = this.page.locator('.product-details, .product-information');
        await productDetails.waitFor({ state: 'attached', timeout: 15000 });

        const productTitle = productDetails.locator('h2');
        const productPrice = productDetails.locator('span span');

        await productTitle.waitFor({ state: 'visible', timeout: 15000 });
        await expect(productTitle).toHaveText(title, { timeout: 15000 });

        await productPrice.waitFor({ state: 'visible', timeout: 15000 });
        await expect(productPrice).toHaveText(price, { timeout: 15000 });
    }





}
