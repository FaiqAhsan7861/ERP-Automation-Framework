import { Locator, Page } from "@playwright/test";

export class AdminLogoutpage{
        page:Page
        readonly Clicklogout : Locator
        constructor(page:Page){
         this.page=page
         this.Clicklogout = page.locator('#mi_logout')
        }
        //method for logout
        public async logout(){
            await this.Clicklogout.waitFor()
            await this.Clicklogout.click()
        }
}