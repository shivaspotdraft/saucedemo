import { Page,Locator } from "@playwright/test";

export class productDetails {
    readonly page: Page;
    readonly productTitle: Locator;
    readonly gobackbutton: Locator;
    readonly addtocartbuttonheader: Locator;
    readonly addtocartbutton: Locator;
    readonly productaddedtocart: Locator;
    constructor(page: Page){
        this.page = page;
        this.productTitle = page.locator('.inventory_details_name');
        this.gobackbutton = page.getByRole('button', { name: 'Back to products' });
        this.addtocartbuttonheader=page.locator("#shopping_cart_container")
        this.productaddedtocart=page.locator("span.shopping_cart_badge")
        this.addtocartbutton=page.getByRole('button', { name: 'Add to cart' });
    }
    
}
