import { test } from "../lib/fixtures.js";



test.describe("Automate the form-filling process", () => {

  test("Navigate and fill the form using CSV data", async ({ DoerzFormFillPage, DoerzFormFillObjectPage }) =>{
    await DoerzFormFillPage.visitDorezlink(DoerzFormFillObjectPage.doerzUrl);
    await DoerzFormFillPage.fillFromData(DoerzFormFillObjectPage.firstNameField, DoerzFormFillObjectPage.lastNameField);
  });
});