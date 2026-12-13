import { expect, Locator , Page } from "@playwright/test";

export class Supplierpage{
page:Page
readonly ClickSupplier : Locator
readonly ClickAddicon  : Locator
readonly SupplierNumber: Locator
readonly SupplierName  : Locator
readonly Address       : Locator
readonly City          : Locator
readonly Country       : Locator
readonly contactPerson : Locator
readonly PhoneNumber   : Locator
readonly Email         :Locator
readonly MobileNumber  : Locator
readonly Notes         :Locator
readonly ClickAdd   :Locator
readonly clickConfirmOk:Locator   
readonly clickAlertOk  : Locator
readonly ClickSearchPannel:Locator
readonly Searchtextbox   :Locator
readonly clickSearchBtn     :Locator
private expNumber! :string
//Write Constructor to Initializa Above Variables
constructor(page:Page){
this.page=page
this.ClickSupplier =page.getByRole('link',{name:'Suppliers'})
this.ClickAddicon =page.locator('a[data-caption="Add"]').first()
this.SupplierNumber = page.getByRole('textbox',{name:'Supplier Number *'})
this.SupplierName = page.getByRole('textbox',{name:'Supplier Name *'})
this.Address = page.getByRole('textbox',{name:'Address *'})
this.City = page.getByRole('textbox',{name:'City *'})
this.Country = page.getByRole('textbox',{name:'Country *'})
this.contactPerson = page.getByRole('textbox',{name:'Contact Person *'})
this.PhoneNumber = page.getByRole('textbox',{name:'Phone Number *'})
this.Email = page.getByRole('textbox',{name:'Email *'})
this.MobileNumber = page.getByRole('textbox',{name:'Mobile Number *'})
this.Notes = page.getByRole('textbox',{name:'Notes *'})
this.ClickAdd = page.locator('#btnAction')
this.clickConfirmOk = page.getByText('OK!',{exact:true}).last()
this.clickAlertOk = page.locator('.ajs-button.btn.btn-primary')
this.ClickSearchPannel = page.locator('span[data-caption="Search"]')
this.Searchtextbox = page.locator('#psearch')
this.clickSearchBtn = page.locator('#btnsubmit')
}
//functions for supplier
//method to navigate to add sipplier page
public async navigateToAddSupplier(){
    await this.ClickSupplier.waitFor()
    await this.ClickSupplier.click()
    await this.ClickAddicon.waitFor()
    await this.ClickAddicon.click()

}
//Adding Supplier
public async addSupplier(supplierName:string,Address:string,City:string,Country:string,
    ContactPerson:string,PhoneNumber:string,Email:string,mobileNumber:string,Notes:string)
{
await this.SupplierNumber.waitFor()
this.expNumber = await this.SupplierNumber.inputValue()
await this.SupplierName.fill(supplierName)
await this.Address.fill(Address)
await this.City.fill(City)
await this.Country.fill(Country)
await this.contactPerson.fill(ContactPerson)
await this.PhoneNumber.fill(PhoneNumber)
await this.Email.fill(Email)
await this.MobileNumber.fill(mobileNumber)
await this.Notes.fill(Notes)
await this.ClickAdd.click()
await this.clickConfirmOk.waitFor()
await this.clickConfirmOk.click()
await this.clickAlertOk.waitFor()
await this.clickAlertOk.click()
}
//verify supplier number in webtable
public async SupplierTable(){
//Step 1: Open Search Panel if it is not visible
if(!await this.Searchtextbox.isVisible())
{
    await this.ClickSearchPannel.waitFor({state:'visible'})
    await this.ClickSearchPannel.click()
}
// Step 2: Enter Supplier Number
await this.Searchtextbox.clear()
await this.Searchtextbox.fill(this.expNumber)
// Step 3: Click Search Button
await this.clickSearchBtn.click()
// Step 4: Identify Supplier Table
const webtable = this.page.locator('#tbl_a_supplierslist tbody')
// Step 5: Identify the Supplier Row
const supplierRow = webtable.locator('tr').filter({
hasText:this.expNumber
})
// Step 6: Verify Supplier Row Visibility
await expect(supplierRow).toBeVisible()
// Step 7: Verify Supplier Number
await expect(supplierRow).toContainText(this.expNumber)
console.log('Supplier Number Found in Table: ' + this.expNumber);

console.log('Complete Supplier Row:');
console.log(await supplierRow.innerText());
console.log('Complete Supplier Row:');    
}
}