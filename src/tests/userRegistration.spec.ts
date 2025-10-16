import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { getUniqueEmail, readRegistrationCSV } from '../helper/utils';

const registrations = readRegistrationCSV('registrationData.csv');

test('Scenario 1: User Registration Test', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);

    const registration = registrations[0];
    await homePage.navigate();
    await homePage.clickSignupLogin();
    await loginPage.verifyNewUserSignupVisible();

    const fullName = `${registration.firstName} QA`;
    const email = getUniqueEmail();
    await loginPage.enterSignupDetails(fullName, email);

    await signupPage.fillAccountDetails();
    await signupPage.fillAddressDetails(registration); // pass single object, not array

    await signupPage.submitAndVerify(fullName);
});
