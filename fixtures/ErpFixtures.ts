import { test as base, expect } from '@playwright/test';
import { AdminLoginpage } from '../Pages/AdminLoginpage';
import { Supplierpage } from '../Pages/Supplierpage';
import { CustomerPage } from '../Pages/CustomerPage';
import { AdminLogoutpage } from '../Pages/AdminLogoutpage';

type stockFixture ={
loginpage:AdminLoginpage
supplierpage:Supplierpage
customerpage:CustomerPage
logoutpage:AdminLogoutpage
}
export const test =base.extend<stockFixture>({
//create fixture for login
loginpage:async({page},use)=>{
const loginpage = new AdminLoginpage(page)
 await loginpage.LaunchUrl(process.env.BASE_URL!)
 await loginpage.LoginApplication(
    process.env.BASE_USER!,process.env.BASE_PASS!)
    await use(loginpage)
},
//create fixture for supplier page
supplierpage: async({page,loginpage},use)=>{
    const supplierpage = new Supplierpage(page)
    await supplierpage.navigateToAddSupplier()
    await use(supplierpage)

},
//create fixture for customer page
customerpage:async({page,loginpage},use)=>{
    const customerpage = new CustomerPage(page)
    await customerpage.navigateToAddcustomer()
    await use(customerpage)
},
//create adminlogout
logoutpage: async({page},use)=>{
    const logoutpage = new AdminLogoutpage(page)
    await logoutpage.logout()
    await use(logoutpage)
}
})