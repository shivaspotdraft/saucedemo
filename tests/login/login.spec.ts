import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pageObjectFile/login';
import * as dotenv from 'dotenv';
import { invalidUser } from '../../testData/testdata'; 
import{ errorMessages } from '../../testData/testdata';
import { inventoryUrl } from '../../config/url';
dotenv.config();

let loginPage:LoginPage;

test.beforeEach(async ({page}) => {
  loginPage = new LoginPage(page);
});

test('should login successfully with valid credentials', async ({page}) => {
  await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);
  await expect(page).toHaveURL(process.env.baseUrl! + inventoryUrl);
});

 test('Attempt login with invalid credentials', async({page})=>{
  await loginPage.login(invalidUser.invalidCreds.username, invalidUser.invalidCreds.password);
  await expect(loginPage.getErrorMessage(errorMessages.invalidCredentials)).toBeVisible();
 })

 test('Attempt login with locked out user', async({page})=>{
  await loginPage.login(invalidUser.lockedOutUser.username, invalidUser.lockedOutUser.password);
  await expect(loginPage.getErrorMessage(errorMessages.lockedOutUser)).toBeVisible();
 })

 test('Login with empty username field', async({page})=>{
  await loginPage.login(invalidUser.emptyUsername.username, invalidUser.emptyUsername.password);
  await expect(loginPage.getErrorMessage(errorMessages.emptyUsername)).toBeVisible();
 })

test('Login with empty password field', async({page})=>{
  await loginPage.login(invalidUser.emptyPassword.username, invalidUser.emptyPassword.password);
  await expect(loginPage.getErrorMessage(errorMessages.emptyPassword)).toBeVisible();
 })
