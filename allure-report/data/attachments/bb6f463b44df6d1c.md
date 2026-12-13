# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleDataUsingExcel.spec.ts >> ERp Module Inventory >> Validate Supplier Module Wipro5
- Location: tests\MultipleDataUsingExcel.spec.ts:23:10

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- generic [ref=f3e2]:
  - generic [ref=f3e3]:
    - link "Stock Accounting" [ref=f3e6] [cursor=pointer]:
      - /url: .
    - strong [ref=f3e9]: Stock Accounting
    - generic [ref=f3e12]:
      - text: "User Name:"
      - strong [ref=f3e13]: Administrator
      - text: "|"
      - link "Logout" [ref=f3e14] [cursor=pointer]:
        - /url: javascript:void(0);
  - text:                             
  - generic [ref=f3e17]:
    - list [ref=f3e18]:
      - listitem [ref=f3e19]:
        - link "Dashboard" [ref=f3e20] [cursor=pointer]:
          - /url: dashboard.php
      - listitem [ref=f3e21]:
        - link "Stock Items" [ref=f3e22] [cursor=pointer]:
          - /url: a_stock_itemslist.php?cmd=resetall
      - listitem [ref=f3e24]:
        - link "Suppliers" [ref=f3e25] [cursor=pointer]:
          - /url: a_supplierslist.php
      - listitem [ref=f3e26]:
        - link "Purchases" [ref=f3e27] [cursor=pointer]:
          - /url: a_purchaseslist.php?cmd=resetall
      - listitem [ref=f3e28]:
        - link "Customers" [ref=f3e29] [cursor=pointer]:
          - /url: a_customerslist.php
      - listitem [ref=f3e30]:
        - link "Sales" [ref=f3e31] [cursor=pointer]:
          - /url: a_saleslist.php?cmd=resetall
      - listitem [ref=f3e32]:
        - link "Outstandings" [ref=f3e33] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f3e35]:
        - link "Administrator" [ref=f3e36] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f3e38]:
        - link " Help (Categories)" [ref=f3e39] [cursor=pointer]:
          - /url: help_categorieslist.php
          - generic [ref=f3e40]: 
          - text: Help (Categories)
        - text:   
      - listitem [ref=f3e42]:
        - link " Settings" [ref=f3e43] [cursor=pointer]:
          - /url: "#"
          - generic [ref=f3e44]: 
          - text: Settings
        - text:          
      - listitem [ref=f3e46]:
        - link " Logout" [ref=f3e47] [cursor=pointer]:
          - /url: logout.php
          - generic [ref=f3e48]: 
          - text: Logout
    - list
  - generic [ref=f3e51]:
    - generic [ref=f3e52]:
      - list [ref=f3e53]:
        - listitem [ref=f3e54]:
          - link "" [ref=f3e55] [cursor=pointer]:
            - /url: index.php
        - listitem [ref=f3e57]:
          - text: /
          - link "Suppliers" [ref=f3e58] [cursor=pointer]:
            - /url: a_supplierslist.php
        - listitem [ref=f3e59]: / Add
        - link "" [ref=f3e60] [cursor=pointer]:
          - /url: javascript:void(0);
      - generic [ref=f3e63]:
        - generic [ref=f3e64] [cursor=pointer]:
          - radio "en" [checked]
          - text: en
        - generic [ref=f3e65] [cursor=pointer]:
          - radio "id"
          - text: id
    - generic [ref=f3e66]:
      - generic [ref=f3e67]:
        - generic [ref=f3e68]:
          - generic [ref=f3e69]: Supplier Number *
          - textbox "Supplier Number *" [ref=f3e73]:
            - /placeholder: ""
            - text: Supplier-00000002960
        - generic [ref=f3e74]:
          - generic [ref=f3e75]: Supplier Name *
          - textbox "Supplier Name *" [ref=f3e79]:
            - /placeholder: Supplier Name
            - text: Wipro5
        - generic [ref=f3e80]:
          - generic [ref=f3e81]: Address *
          - textbox "Address *" [ref=f3e85]:
            - /placeholder: Address
            - text: Ts
        - generic [ref=f3e86]:
          - generic [ref=f3e87]: City *
          - textbox "City *" [ref=f3e91]:
            - /placeholder: City
            - text: Hyd
        - generic [ref=f3e92]:
          - generic [ref=f3e93]: Country *
          - textbox "Country *" [ref=f3e97]:
            - /placeholder: Country
            - text: india
        - generic [ref=f3e98]:
          - generic [ref=f3e99]: Contact Person *
          - textbox "Contact Person *" [ref=f3e103]:
            - /placeholder: Contact Person
            - text: Faiq
        - generic [ref=f3e104]:
          - generic [ref=f3e105]: Phone Number *
          - textbox "Phone Number *" [ref=f3e109]:
            - /placeholder: Phone Number
            - text: "23434348"
        - generic [ref=f3e110]:
          - generic [ref=f3e111]: Email *
          - textbox "Email *" [active] [ref=f3e115]:
            - /placeholder: Email
            - text: Faiq@Wipro.com
        - generic [ref=f3e116]:
          - generic [ref=f3e117]: Mobile Number *
          - textbox "Mobile Number *" [ref=f3e121]:
            - /placeholder: Mobile Number
        - generic [ref=f3e122]:
          - generic [ref=f3e123]: Notes *
          - textbox "Notes *" [ref=f3e127]:
            - /placeholder: Notes
      - generic [ref=f3e129]:
        - button "Add" [ref=f3e130] [cursor=pointer]
        - button "Cancel" [ref=f3e131] [cursor=pointer]
  - generic [ref=f3e133]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f3e134] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f3e135] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f3e136] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f3e137] [cursor=pointer]:
      - /url: javascript:void(0);
```

# Test source

```ts
  1   | import { expect, Locator , Page } from "@playwright/test";
  2   | 
  3   | export class Supplierpage{
  4   | page:Page
  5   | readonly ClickSupplier : Locator
  6   | readonly ClickAddicon  : Locator
  7   | readonly SupplierNumber: Locator
  8   | readonly SupplierName  : Locator
  9   | readonly Address       : Locator
  10  | readonly City          : Locator
  11  | readonly Country       : Locator
  12  | readonly contactPerson : Locator
  13  | readonly PhoneNumber   : Locator
  14  | readonly Email         :Locator
  15  | readonly MobileNumber  : Locator
  16  | readonly Notes         :Locator
  17  | readonly ClickAdd   :Locator
  18  | readonly clickConfirmOk:Locator   
  19  | readonly clickAlertOk  : Locator
  20  | readonly ClickSearchPannel:Locator
  21  | readonly Searchtextbox   :Locator
  22  | readonly clickSearchBtn     :Locator
  23  | private expNumber! :string
  24  | //Write Constructor to Initializa Above Variables
  25  | constructor(page:Page){
  26  | this.page=page
  27  | this.ClickSupplier =page.getByRole('link',{name:'Suppliers'})
  28  | this.ClickAddicon =page.locator('a[data-caption="Add"]').first()
  29  | this.SupplierNumber = page.getByRole('textbox',{name:'Supplier Number *'})
  30  | this.SupplierName = page.getByRole('textbox',{name:'Supplier Name *'})
  31  | this.Address = page.getByRole('textbox',{name:'Address *'})
  32  | this.City = page.getByRole('textbox',{name:'City *'})
  33  | this.Country = page.getByRole('textbox',{name:'Country *'})
  34  | this.contactPerson = page.getByRole('textbox',{name:'Contact Person *'})
  35  | this.PhoneNumber = page.getByRole('textbox',{name:'Phone Number *'})
  36  | this.Email = page.getByRole('textbox',{name:'Email *'})
  37  | this.MobileNumber = page.getByRole('textbox',{name:'Mobile Number *'})
  38  | this.Notes = page.getByRole('textbox',{name:'Notes *'})
  39  | this.ClickAdd = page.locator('#btnAction')
  40  | this.clickConfirmOk = page.getByText('OK!',{exact:true}).last()
  41  | this.clickAlertOk = page.locator('.ajs-button.btn.btn-primary')
  42  | this.ClickSearchPannel = page.locator('span[data-caption="Search"]')
  43  | this.Searchtextbox = page.locator('#psearch')
  44  | this.clickSearchBtn = page.locator('#btnsubmit')
  45  | }
  46  | //functions for supplier
  47  | //method to navigate to add sipplier page
  48  | public async navigateToAddSupplier(){
  49  |     await this.ClickSupplier.waitFor()
  50  |     await this.ClickSupplier.click()
  51  |     await this.ClickAddicon.waitFor()
  52  |     await this.ClickAddicon.click()
  53  | 
  54  | }
  55  | //Adding Supplier
  56  | public async addSupplier(supplierName:string,Address:string,City:string,Country:string,
  57  |     ContactPerson:string,PhoneNumber:string,Email:string,mobileNumber:string,Notes:string)
  58  | {
  59  | await this.SupplierNumber.waitFor()
  60  | this.expNumber = await this.SupplierNumber.inputValue()
  61  | await this.SupplierName.fill(supplierName)
  62  | await this.Address.fill(Address)
  63  | await this.City.fill(City)
  64  | await this.Country.fill(Country)
  65  | await this.contactPerson.fill(ContactPerson)
  66  | await this.PhoneNumber.fill(PhoneNumber)
  67  | await this.Email.fill(Email)
> 68  | await this.MobileNumber.fill(mobileNumber)
      |                         ^ Error: locator.fill: value: expected string, got undefined
  69  | await this.Notes.fill(Notes)
  70  | await this.ClickAdd.click()
  71  | await this.clickConfirmOk.waitFor()
  72  | await this.clickConfirmOk.click()
  73  | await this.clickAlertOk.waitFor()
  74  | await this.clickAlertOk.click()
  75  | }
  76  | //verify supplier number in webtable
  77  | public async SupplierTable(){
  78  | //Step 1: Open Search Panel if it is not visible
  79  | if(!await this.Searchtextbox.isVisible())
  80  | {
  81  |     await this.ClickSearchPannel.waitFor({state:'visible'})
  82  |     await this.ClickSearchPannel.click()
  83  | }
  84  | // Step 2: Enter Supplier Number
  85  | await this.Searchtextbox.clear()
  86  | await this.Searchtextbox.fill(this.expNumber)
  87  | // Step 3: Click Search Button
  88  | await this.clickSearchBtn.click()
  89  | // Step 4: Identify Supplier Table
  90  | const webtable = this.page.locator('#tbl_a_supplierslist tbody')
  91  | // Step 5: Identify the Supplier Row
  92  | const supplierRow = webtable.locator('tr').filter({
  93  | hasText:this.expNumber
  94  | })
  95  | // Step 6: Verify Supplier Row Visibility
  96  | await expect(supplierRow).toBeVisible()
  97  | // Step 7: Verify Supplier Number
  98  | await expect(supplierRow).toContainText(this.expNumber)
  99  | console.log('Supplier Number Found in Table: ' + this.expNumber);
  100 | 
  101 | console.log('Complete Supplier Row:');
  102 | console.log(await supplierRow.innerText());
  103 | console.log('Complete Supplier Row:');    
  104 | }
  105 | }
```