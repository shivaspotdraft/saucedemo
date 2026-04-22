import {Page,Locator} from '@playwright/test';
import { productDetails } from './productDetails';
export class shoppingCart{
    readonly page:Page;
    constructor(page:Page){
        this.page=page;
    }


getRemoveButton(parent: Locator): Locator {
    return parent.getByRole('button', { name: 'Remove' });
}

getaddToCartButton(parent: Locator): Locator {
    return parent.getByRole('button', { name: 'Add to cart' });
}
}