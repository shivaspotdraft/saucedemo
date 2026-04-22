import {expect, test} from '@playwright/test';
import { LoginPage } from '../../pageObjectFile/login';
import { InventoryPage } from '../../pageObjectFile/inventory';
import { inventoryUrl } from '../../config/url';
import { PRODUCTS } from '../../testData/testdata';

let inventoryPage:InventoryPage;
let loginPage:LoginPage;
test.beforeEach(async ({page}) => {
  loginPage = new LoginPage(page);
  await page.goto(process.env.baseUrl!);
  await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);
  expect(page).toHaveURL(process.env.baseUrl! + inventoryUrl);
  inventoryPage = new InventoryPage(page);
});

test('View all products on inventory page', async () => {
 await expect(inventoryPage.inventoryitem).toHaveCount(6);
 for (const [title, details] of Object.entries(PRODUCTS)) {
  const item = inventoryPage.inventoryitem.filter({ has: inventoryPage.inventoryitemname.getByText(title) });
   await expect(item.locator(inventoryPage.inventoryitemprice)).toContainText(details.price);
   await expect(item.locator(inventoryPage.addtocartbutton)).toBeVisible();
 } 
}
)

test('Sort products by name A to Z', async () => {
  await expect(inventoryPage.filterbutton).toBeVisible();
  await inventoryPage.filterbutton.selectOption('az');
  await expect(inventoryPage.sortOption).toHaveText('Name (A to Z)');
  const orderslist= await inventoryPage.inventoryitemname.allTextContents();
  const sortedList = [...orderslist].sort();
  expect(orderslist).toEqual(sortedList);
})

test('Sort products by name Z to A', async () => {
 await inventoryPage.filterbutton.selectOption('za');
 await expect(inventoryPage.sortOption).toHaveText('Name (Z to A)');
 const orderslist= await inventoryPage.inventoryitemname.allTextContents();
 const sortedList = [...orderslist].sort().reverse();
 expect(orderslist).toEqual(sortedList);

})     

test   ('Sort products by price low to high', async () => {
  await inventoryPage.filterbutton.selectOption('lohi');
  await expect(inventoryPage.sortOption).toHaveText('Price (low to high)');
  const orderslist= await inventoryPage.inventoryitemprice.allTextContents();
  const sortedList = [...orderslist].sort((a, b) => parseFloat(a.replace('$', '')) - parseFloat(b.replace('$', '')));
  expect(orderslist).toEqual(sortedList);
})

test('Sort products by price high to low', async () => {
  await inventoryPage.filterbutton.selectOption('hilo');
  await expect(inventoryPage.sortOption).toHaveText('Price (high to low)');
  const orderslist= await inventoryPage.inventoryitemprice.allTextContents();
  const sortedList = [...orderslist].sort((a, b) => parseFloat(b.replace('$', '')) - parseFloat(a.replace('$', '')));
  expect(orderslist).toEqual(sortedList);
})

test('Product hover color', async () => {
    await inventoryPage.inventoryitemname.first().hover();
    await expect(inventoryPage.inventoryitemname.first()).toHaveCSS('color', 'rgb(61, 220, 145)');
})

