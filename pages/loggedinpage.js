

/*

IMP:-

If data stored in more than one json then used the array 

Then whenever we write test cases then use for of loop and use $()Methods
 Here we store the locators and the actions (methods) for the login page
 */
export class LoginPage {

/**
   * @param {import('@playwright/test').Page} page
   */    
  //Above @param =Used to fetch all page.getbyrole/text methods in JS

  //Here we used export to use this class to call the locators and methods from this class to the spec.js file

  /*
  Plain JS (POJO style):
  Define the properties inside the constructor with `this`.
  `page` is the Playwright Page fixture, which provides the methods
  (goto, locator, getByRole, and so on).
  */
  constructor(page) {
    this.page = page;                                //Create  the property
  this.username=page.locator('#username')           //create the another property
    this.password = page.locator('#password');
    this.loginButton = page.locator('#submit')
    this.error=page.locator('#error')
    this.successmsg=page.getByText("Logged In Successfully")
    
  }

  // Actions (methods)
  async naviagtetourl(url) {
    await this.page.goto(url)
  }

  async login(user, pass) {
    await this.username.fill(user)            //Read the property
    await this.password.fill(pass)
    await this.loginButton.click();
 }

  //  async Invalidlogin(user, invalidpass) {
  //   await this.username.fill(user)            //Read the property
  //   await this.password.fill(invalidpass)
  //   await this.loginButton.click();
  
}

