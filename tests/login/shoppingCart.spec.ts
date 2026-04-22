import {test,expect} from '@playwright/test';
import { LoginPage } from '../../pageObjectFile/login';
import { InventoryPage } from '../../pageObjectFile/inventory';
import { productDetails } from '../../pageObjectFile/productDetails';
import { shoppingCart } from '../../pageObjectFile/shoppingCart';
let inventoryPage:InventoryPage;
let loginPage:LoginPage;
let productDetailsPage:productDetails;
let shoppingCartPage:shoppingCart;

test.beforeEach(async ({page}) => {
    loginPage = new LoginPage(page);  
    await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);
    inventoryPage = new InventoryPage(page);
    productDetailsPage = new productDetails(page);
    shoppingCartPage = new shoppingCart(page);

})

test('Add single product to cart', async ({page}) => {
    const product = inventoryPage.inventoryitem.filter({ hasText:'Sauce Labs Backpack' })
    const addtocartButton = shoppingCartPage.getaddToCartButton(product);
    await addtocartButton.click();
    const removeButton = shoppingCartPage.getRemoveButton(product);
    await expect(removeButton).toBeVisible();
    await expect(productDetailsPage.productaddedtocart).toHaveText('1');
})