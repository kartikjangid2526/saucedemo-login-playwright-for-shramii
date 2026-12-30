import { Page } from "@playwright/test";
export class Register2 {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }


    SignUpLoginIcon = `//a[normalize-space()='Signup / Login']`
    Name = `//input[@placeholder='Name']`
    Email_Address = `//input[@data-qa='signup-email']`
    Signup = `//button[normalize-space()='Signup']`

    gender_male = `//label[normalize-space()='Mr.']`
    password = `//input[@id='password']`
    day = `//select[@id='days']`
    months = `//select[@id='months']`
    years = `//select[@id='years']`

    checkBox1 = `//input[@id='newsletter']`
    checkBox2 = `//input[@id='optin']`

    fist_name = `//input[@id='first_name']`
    Last_name = `//input[@id='last_name']`
    Company = `//input[@id='company']`
    Address = `//input[@id='address1']`
    contry = `//select[@id='country']`
    state = `//input[@id='state']`
    city = `//input[@id='city']`
    Zipcode = `//input[@id='zipcode']`
    Mobile_Number = `//input[@id='mobile_number']`
    Create_Account = `//button[normalize-space()='Create Account']`
    


    async click_SignUpLoginIcon() {
        await this.page.click(this.SignUpLoginIcon)
    }

    async Fill_Name(Name: string) {
        await this.page.fill(this.Name, Name)
    }
    async Fill_Email_Address(Email: string) {
        await this.page.fill(this.Email_Address, Email)
    }
    async click_SignUp() {
        await this.page.click(this.Signup)
    }
    async click_gender_male() {
        await this.page.click(this.gender_male)
    }
    async fill_password(Password: string) {
        await this.page.fill(this.password, Password)
    }
    async select_Date_of_Birth(d: string, m: string, y: string) {
        await this.page.selectOption(this.day, d);
        await this.page.selectOption(this.months, m);
        await this.page.selectOption(this.years, y);
    }
    async Select_checkBox1() {
        await this.page.click(this.checkBox1)
    }
    async select_checkBox2() {
        await this.page.click(this.checkBox2)
    }
    async fill_FirstName(FirstName: string) {
        await this.page.fill(this.fist_name, FirstName)
    }
    async Fill_last_name(LastName: string) {
        await this.page.fill(this.Last_name, LastName)
    }
    async Fill_Company_Name(Comp_Name: string) {
        await this.page.fill(this.Company, Comp_Name)
    }
    async fill_Address(Address: string) {
        await this.page.fill(this.Address, Address)
    }
    async fill_Country(CountryValueOrLabel: string) {
        await this.page.selectOption(this.contry, CountryValueOrLabel);
    }

    async fill_State(StateValueOrLabel: string) {
        await this.page.fill(this.state, StateValueOrLabel);
    }
    async fill_city(City : string ){
        await this.page.fill(this.city , City)
    }
    async Fill_Zipcode(zipcode : string){
        await this.page.fill(this.Zipcode,zipcode)
    }
    async Fill_Mobile_number (Number : string){
        await this.page.fill(this.Mobile_Number, Number)
    }
    async Fill_Create_Account(){
        await this.page.click(this.Create_Account)
    }

}

