import { Page,Locator} from "@playwright/test";
export class InventoryPage{
    readonly page:Page;
    readonly productTitle:Locator;
    readonly inventoryitem:Locator;
    readonly inventoryitemname:Locator;
    readonly inventoryitemprice:Locator;
    readonly inventoryitemdesc:Locator;
    readonly addtocartbutton:Locator;
    readonly removebutton:Locator;
    readonly secondaryHeader:Locator;
    readonly sortOption:Locator;
    readonly filterbutton:Locator;
    constructor(page:Page){
        this.page=page;
        this.inventoryitem=page.locator('.inventory_item');
        this.productTitle=page.locator('.title');
        this.inventoryitemname=page.locator('.inventory_item_name');
        this.inventoryitemprice=page.locator('.inventory_item_price');
        this.inventoryitemdesc=page.locator('.inventory_item_desc');
        this.removebutton=page.getByRole('button', { name: 'Remove' });
        this.addtocartbutton=page.getByRole('button', { name: 'Add to cart' });
        this.secondaryHeader = page.locator('.header_secondary_container');
        this.sortOption = page.locator('.active_option');
        this.filterbutton = this.secondaryHeader.locator('.product_sort_container');

    }
    async isProductTitleVisible(){
        return await this.productTitle.isVisible();
    }
}