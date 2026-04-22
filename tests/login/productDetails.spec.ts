import {test,expect} from '@playwright/test';
import { LoginPage } from '../../pageObjectFile/login'; 
import { InventoryPage } from '../../pageObjectFile/inventory';
import { inventoryUrl } from '../../config/url';
import { productDetails } from '../../pageObjectFile/productDetails';

let inventoryPage:InventoryPage;
let loginPage:LoginPage;
let productDetailsPage:productDetails;

test.beforeEach(async ({page}) => {
    loginPage = new LoginPage(page);  
    await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);
    await expect(page).toHaveURL(process.env.baseUrl! + inventoryUrl);
    inventoryPage = new InventoryPage(page);
    productDetailsPage = new productDetails(page);

}
)

test('product title is clickable and navigates to product details page', async ({page}) => {
  await inventoryPage.inventoryitemname.first().click();
  await expect(page).toHaveURL(/inventory-item\.html\?id=/);
  await expect(productDetailsPage.productTitle).toHaveText('Sauce Labs Backpack');  
})

test('Navigate to product detail page by clicking product image and going back to inventory', async ({page}) => {
  await inventoryPage.inventoryitem.getByAltText('Sauce Labs Backpack').click();
  await expect(page).toHaveURL(/inventory-item\.html\?id=/);
  await expect(productDetailsPage.productTitle).toHaveText('Sauce Labs Backpack');  
  await expect(productDetailsPage.gobackbutton).toBeVisible();
  await productDetailsPage.gobackbutton.click();
  await expect(page).toHaveURL(process.env.baseUrl! + inventoryUrl);
})

test('Add product to cart from product details page', async ({page}) => {
    await expect(productDetailsPage.addtocartbuttonheader).toBeVisible();
    await expect(productDetailsPage.productaddedtocart).toBeHidden();
    await inventoryPage.inventoryitemname.filter({ hasText:'Sauce Labs Backpack' }).click();
    await expect(page).toHaveURL(/inventory-item\.html\?id=/);
    await productDetailsPage.addtocartbutton.click();
    await expect(productDetailsPage.productaddedtocart).toHaveText('1');

})
