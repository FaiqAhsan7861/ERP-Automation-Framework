# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleDataUsingExcel.spec.ts >> ERp Module Inventory >> Validate Customer Module Tech3
- Location: tests\MultipleDataUsingExcel.spec.ts:43:9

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
          - link "Customers" [ref=f3e58] [cursor=pointer]:
            - /url: a_customerslist.php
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
          - generic [ref=f3e69]: Customer Number *
          - textbox "Customer Number *" [ref=f3e73]:
            - /placeholder: ""
            - text: Customer-00000002309
        - generic [ref=f3e74]:
          - generic [ref=f3e75]: Customer Name *
          - textbox "Customer Name *" [ref=f3e79]:
            - /placeholder: Customer Name
            - text: Tech3
        - generic [ref=f3e80]:
          - generic [ref=f3e81]: Address *
          - textbox "Address *" [active] [ref=f3e85]:
            - /placeholder: Address
            - text: Karnataka
        - generic [ref=f3e86]:
          - generic [ref=f3e87]: City *
          - textbox "City *" [ref=f3e91]:
            - /placeholder: City
        - generic [ref=f3e92]:
          - generic [ref=f3e93]: Country *
          - textbox "Country *" [ref=f3e97]:
            - /placeholder: Country
        - generic [ref=f3e98]:
          - generic [ref=f3e99]: Contact Person *
          - textbox "Contact Person *" [ref=f3e103]:
            - /placeholder: Contact Person
        - generic [ref=f3e104]:
          - generic [ref=f3e105]: Phone Number *
          - textbox "Phone Number *" [ref=f3e109]:
            - /placeholder: Phone Number
        - generic [ref=f3e110]:
          - generic [ref=f3e111]: Email *
          - textbox "Email *" [ref=f3e115]:
            - /placeholder: Email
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
  1   | import { expect, Locator, Page } from "@playwright/test"
  2   | 
  3   | export class CustomerPage
  4   | {
  5   | readonly  page:Page
  6   | readonly clickCustomers: Locator
  7   | readonly clickAddIcon :Locator
  8   | readonly CustomerNumber :Locator
  9   | readonly Customername:Locator
  10  | readonly Address:Locator
  11  | readonly City:Locator
  12  | readonly Country:Locator
  13  | readonly contactPerson:Locator
  14  | readonly PhoneNumber:Locator
  15  | readonly Email:Locator
  16  | readonly MobileNumber:Locator
  17  | readonly Notes:Locator
  18  | readonly ClickAdd: Locator
  19  | readonly clickConfirmOk :Locator
  20  | readonly clickAlertOk: Locator
  21  | readonly clickSearchpanel:Locator
  22  | readonly SearchTextbox:Locator
  23  | readonly clickSearchBtn: Locator
  24  | private expNumber!: string
  25  | //write constructor to initilize for above varibales
  26  | constructor(page:Page)
  27  | {
  28  | this.page=page
  29  | this.clickCustomers = page.locator('#mi_a_customers')
  30  | this.clickAddIcon = page.locator('a[data-caption="Add"]').first()
  31  | this.CustomerNumber = page.getByRole('textbox',{name:'Customer Number *'})
  32  | this.Customername = page.getByRole('textbox',{name:'Customer Name *'})
  33  | this.Address = page.getByRole('textbox',{name:'Address *'})
  34  | this.City = page.getByRole('textbox',{name:'City *'})
  35  | this.Country = page.getByRole('textbox',{name:'Country *'})
  36  | this.contactPerson = page.getByRole('textbox',{name:'Contact Person *'})
  37  | this.PhoneNumber = page.getByRole('textbox',{name:'Phone Number *'})
  38  | this.Email = page.getByRole('textbox',{name:'Email *'})
  39  | this.MobileNumber = page.getByRole('textbox',{name:'Mobile Number *'})
  40  | this.Notes = page.getByRole('textbox',{name:'Notes *'})
  41  | this.ClickAdd = page.locator('#btnAction')
  42  | this.clickConfirmOk = page.getByText('OK!',{exact:true}).last()
  43  | this.clickAlertOk = page.locator('.ajs-button.btn.btn-primary')
  44  | this.clickSearchpanel = page.locator('span[data-caption="Search"]')
  45  | this.SearchTextbox = page.locator('#psearch')
  46  | this.clickSearchBtn = page.locator('#btnsubmit')
  47  | 
  48  | }
  49  | //functions foe supplier
  50  | //method to navigate to add sipplier page
  51  | public async navigateToAddcustomer()
  52  | {
  53  | await this.clickCustomers.waitFor()
  54  | await this.clickCustomers.click()
  55  | await this.clickAddIcon.waitFor()
  56  | await this.clickAddIcon.click()
  57  | 
  58  | }
  59  | //method fro adding supplier
  60  | public async addCustomer(customerName:string,Address:string,City:string,Country:string,
  61  | ContactPerson:string,PhoneNumber:string,Email:string,mobileNumber:string,Notes:string)
  62  | {
  63  | await this.CustomerNumber.waitFor()
  64  | this.expNumber= await this.CustomerNumber.inputValue()
  65  | await this.Customername.fill(customerName)
  66  | await this.Address.fill(Address)
> 67  | await this.City.fill(City)
      |                 ^ Error: locator.fill: value: expected string, got undefined
  68  | await this.Country.fill(Country)
  69  | await this.contactPerson.fill(ContactPerson)
  70  | await this.PhoneNumber.fill(PhoneNumber)
  71  | await this.Email.fill(Email)
  72  | await this.MobileNumber.fill(mobileNumber)
  73  | await this.Notes.fill(Notes)
  74  | await this.ClickAdd.click()
  75  | await this.clickConfirmOk.waitFor()
  76  | await this.clickConfirmOk.click()
  77  | await this.clickAlertOk.waitFor()
  78  | await this.clickAlertOk.click()
  79  | }
  80  | //verify customer number in webtable
  81  | public async customerTable()
  82  | {
  83  | //Step 1: Open Search Panel if it is not visible
  84  | if(!await this.SearchTextbox.isVisible())
  85  | {
  86  | await this.clickSearchpanel.waitFor({state:'visible'})
  87  | await this.clickSearchpanel.click()
  88  | }
  89  | // Step 2: Enter customer Number
  90  | await this.SearchTextbox.clear();
  91  | await this.SearchTextbox.fill(this.expNumber);
  92  | // Step 3: Click Search Button
  93  | await this.clickSearchBtn.click()
  94  | // Step 4: Identify customer Table
  95  | const webtable = this.page.locator('#tbl_a_customerslist tbody')
  96  | // Step 5: Identify the customer Row
  97  | const CustomerRow = webtable.locator('tr').filter({
  98  | hasText: this.expNumber
  99  | });
  100 | 
  101 | // Step 6: Verify customer Row Visibility
  102 | await expect(CustomerRow).toBeVisible();
  103 | 
  104 | // Step 7: Verify customer Number
  105 | await expect(CustomerRow).toContainText(this.expNumber);
  106 | console.log('Customer Number Found in Table: ' + this.expNumber);
  107 | // Step 8: Print Complete Row
  108 | console.log('Complete Customer Row:');
  109 | console.log(await CustomerRow.innerText());
  110 | console.log('Complete Customer Row:');
  111 | }
  112 | 
  113 | }
```