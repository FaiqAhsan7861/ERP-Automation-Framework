# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SingleData.spec.ts >> Erp Module Inventory >> Validate Supplier
- Location: tests\SingleData.spec.ts:4:1

# Error details

```
Error: page.goto: url: expected string, got undefined
```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | 
  3  | export class AdminLoginpage{
  4  | //define properties and locators for login
  5  | page:Page
  6  | readonly username : Locator
  7  | readonly password : Locator
  8  | readonly Loginbtn : Locator
  9  | HomePageIdentifier : Locator
  10 | //write constructor for login
  11 | constructor(page:Page){
  12 | this.page=page
  13 | this.username = page.getByRole('textbox',{name:'User Name'})
  14 | this.password = page.getByRole('textbox',{name:'Password'})
  15 | this.Loginbtn = page.locator('#btnsubmit')
  16 | this.HomePageIdentifier = page.locator('#ewPageCaption')
  17 | }
  18 | //write function for url and Login
  19 | public async LaunchUrl(Url:string)
  20 | {
> 21 | await this.page.goto(Url)
     |                 ^ Error: page.goto: url: expected string, got undefined
  22 | }
  23 | public async LoginApplication(user:string,passwd:string){
  24 | await this.username.waitFor()
  25 | await this.username.clear()
  26 | await this.username.fill(user)
  27 | await this.password.clear()
  28 | await this.password.fill(passwd)
  29 | await this.Loginbtn.click()
  30 | await this.HomePageIdentifier.waitFor()
  31 | await expect(this.HomePageIdentifier).toBeVisible()
  32 | }
  33 | }
  34 | 
```