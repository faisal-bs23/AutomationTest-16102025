import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { readProductsCSV } from '../helper/utils';

const products = readProductsCSV('products.csv');

test.describe('Scenario 2: Search Product Test', () => {
    products.forEach(product => {
        test(`Search and verify product: ${product.title}`, async ({ page }) => {
            const homePage = new HomePage(page);
            const productsPage = new ProductsPage(page);

            await test.step('Open homepage', async () => {
                await homePage.navigate();
            });

            await test.step('Go to Products page', async () => {
                await homePage.goToProductsPage();
                await productsPage.verifyAllProductsPage();
            });

            await test.step(`Search for product: ${product.title}`, async () => {
                await productsPage.searchProduct(product.title);
            });

            await test.step(`Verify product details for: ${product.title}`, async () => {
                await productsPage.viewProduct(product.title, product.price);
            });
        });
    });
});
