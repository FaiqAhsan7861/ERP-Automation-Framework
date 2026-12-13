import { expect, Locator, Page } from "@playwright/test";

export class AdminLoginpage{
//define properties and locators for login
page:Page
readonly username : Locator
readonly password : Locator
readonly Loginbtn : Locator
HomePageIdentifier : Locator
//write constructor for login
constructor(page:Page){
this.page=page
this.username = page.getByRole('textbox',{name:'User Name'})
this.password = page.getByRole('textbox',{name:'Password'})
this.Loginbtn = page.locator('#btnsubmit')
this.HomePageIdentifier = page.locator('#ewPageCaption')
}
//write function for url and Login
public async LaunchUrl(Url:string)
{
await this.page.goto(Url)
}
public async LoginApplication(user:string,passwd:string){
await this.username.waitFor()
await this.username.clear()
await this.username.fill(user)
await this.password.clear()
await this.password.fill(passwd)
await this.Loginbtn.click()
await this.HomePageIdentifier.waitFor()
await expect(this.HomePageIdentifier).toBeVisible()
}
}
