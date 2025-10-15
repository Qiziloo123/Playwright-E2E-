import { expect } from "playwright/test";
import { config } from "../config/testConfig";
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

// Read and parse the CSV file manually
const csvFilePath = path.join(__dirname, 'assets', 'user_data.csv');
const fileContent = fs.readFileSync(csvFilePath, 'utf8');

// Split CSV content into rows
const rows = fileContent.split('\n').filter(row => row.trim() !== ''); // remove any empty lines

// Extract the header and rows of data
const headers = rows[0].split(','); // First row is headers (First_Name, Last_Name, etc.)
const dataRows = rows.slice(1); // Remaining rows are the actual data

export class DoerzFormFillPage{
    constructor(page, context){
        this.page = page;
        this.context = context;
        this.headers = headers;  // CSV headers
        this.dataRows = dataRows;
    }

    async visitDorezlink(url) {
        await this.page.goto(url);
    }

    getDataFromCSV(row) {
        const columns = row.split(','); // Split the row by commas
        const data = {};
        headers.forEach((header, index) => {
          data[header] = columns[index].trim(); // Map headers to corresponding values
        });
      
        return data;
    }

    async fillFromData(firstField, secondField) {
        for (const row of dataRows) {
            const data = this.getDataFromCSV(row);
            const firstName = data['First_Name'];
            const lastName = data['Last_Name'];
            await this.page.getByRole('textbox', { name: firstField }).click();
            await this.page.getByRole('textbox', { name: firstField }).fill(firstName);
            await this.page.getByRole('textbox', { name: secondField }).click();
            await this.page.getByRole('textbox', { name: secondField }).fill(lastName);
            const buttonLocator = this.page.locator('button.submit-btn');
            // Wait for the ID to change
            await buttonLocator.waitFor({ state: 'attached' });
            // Wait for 4 seconds (simulate the time after which the ID changes)
            await this.page.waitForTimeout(config.minTimeout);
            // Get the updated ID of the button
            const buttonId = await buttonLocator.getAttribute('id');
            // Now click the button using the updated ID
            await this.page.click(`button#${buttonId}`);
        }
    }
}