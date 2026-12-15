import { Page, Locator } from '@playwright/test';

//above import page,locator used to fetch all page related methods

export class LoggedinPage {
  // 1. Define the properties with type annotations
   page: Page;        //This is the common for all Properties
  username: Locator;
  password: Locator;
  loginButton: Locator;
  error:Locator;
  
  

  // 2. Use the constructor to assign all the properties
  constructor(page: Page) {
    this.page = page;                      //This is the common
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#submit')
     this.error=page.locator('#error')
    
  }

  // 3. Write the methods
  async goto(url:string){
     await this.page.goto(url)
  }

  async loginwithvaliddata(user: string, pass: string){
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
