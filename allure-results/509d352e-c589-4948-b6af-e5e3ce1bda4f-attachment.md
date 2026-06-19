# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productDetails.spec.js >> Product Details:
- Location: tests\productDetails.spec.js:6:5

# Error details

```
Error: locator.check: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('checkbox', { name: 'Checkbox 4 (+$48.00)' })

```

# Test source

```ts
  1  | export class productDetails {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  |         this.productCheckbox = page.getByRole("checkbox", { name: 'Checkbox 4 (+$48.00)' });
  5  |         this.productTextbox = page.locator("//input[@id='input-option208']");
  6  |         this.prdouctDropdown = page.locator("#input-option217");
  7  |         this.productTextarea = page.locator("#input-option209");
  8  |         this.productUploadfile = page.locator("#button-upload222");
  9  |         this.productDate = page.locator
  10 |             ("//div[@class='input-group date']/input[@id='input-option219']")
  11 |         this.productQty = page.locator("//input[@id='input-quantity']");
  12 |     }
  13 |     async selectProCheckBox() {
> 14 |         await this.productCheckbox.check();
     |                                    ^ Error: locator.check: Target page, context or browser has been closed
  15 |     }
  16 |     async textBoxFirst(textfirst) {
  17 |         await this.productTextbox.fill(textfirst);
  18 |     }
  19 |     async dropdown(value) {
  20 |         await this.prodouctDropdown.selectOption(value);
  21 |     }
  22 |     async textarea(message) {
  23 |         await this.productTextarea.fill(message);
  24 |     }
  25 |     async uploadfile(file) {
  26 |         await this.productUploadfile.setInputfiles(file);
  27 |     }
  28 |     async datepicker(date) {
  29 |         await this.productDate.fill(date);
  30 |     }
  31 |     async qtytext(qtext) {
  32 |         await this.productQty.fill(qtext);
  33 |     }
  34 | }
```