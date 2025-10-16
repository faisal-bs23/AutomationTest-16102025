// import { test } from '@playwright/test';
// import {LoginPage} from "../pages/LoginPage";
//
// test("Verify user is able to login successfully", async ({ page, baseURL }) => {
//     const loginPage = new LoginPage(page);
//     await loginPage.navigate(baseURL!);
//     await loginPage.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);
//     await page.waitForTimeout(10000);
//     await page.context().storageState({path:'storageState.json'})
// });