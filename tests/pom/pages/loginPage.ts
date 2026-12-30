import { Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  emailInput = "//input[@id='Email']";
  passwordInput = "//input[@id='Password']";
  loginButton = "//a[normalize-space()='Login']";
  loginicon = "//a[normalize-space()='Log in']";  
  errorMessage = '.alert-danger';

  beforeLogin() {
    return this.page.goto('https://demowebshop.tricentis.com/');
  } 
  async clickOnMyAccountLink() {
    await this.page.click("//span[normalize-space()='My Account']");
  } 
   async clickLoginIcon() {
    await this.page.click(this.loginicon);
  }
  async usermane(email: string) {
    await this.page.fill(this.emailInput, email);   
  }

  async password(password: string) {
    await this.page.fill(this.passwordInput, password);
  }

  async clickLoginButton() {
    await this.page.click(this.loginButton);
  }

 
 
}
