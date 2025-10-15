import {test as baseTest} from "@playwright/test";
import { DoerzFormFillPage } from "../pages/DoerzFormFillPage";
import { DoerzFormFillObjectPage } from "../pages/DoerzFormFillObjectPage";

export const test = baseTest.extend({
    DoerzFormFillPage: async ({page, context}, use) => {
        await use(new DoerzFormFillPage(page, context));
    },

    DoerzFormFillObjectPage: async ({page, context}, use) => {
        await use(new DoerzFormFillObjectPage(page, context));
    }

})