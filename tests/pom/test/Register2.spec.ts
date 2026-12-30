import {test} from '@playwright/test'
import { Register2 } from '../pages/Register2';
import logindata2 from '../../practice2/test-data2/logindata2.json';

const emailWithTimestamp = `kartik_${Date.now()}@test.com`;
test.describe('Register2', ()=>{

    test.beforeEach(async ({page})=>{
        let register2 = new Register2(page)
        await page.goto('https://automationexercise.com/')
    })
    test('goto New User Signup!', async ({page})=>{
        let register2 = new Register2(page)
        await register2.click_SignUpLoginIcon()
        await register2.Fill_Name('Kartik')
        await register2.Fill_Email_Address(emailWithTimestamp)
        await register2.click_SignUp()
        await page.waitForSelector(register2.password);
    })
    test('goto the register page and fill the all required fields and click on create account', async ({page})=>{
        let register2 = new Register2(page)
        await register2.click_SignUpLoginIcon()
        await register2.Fill_Name(logindata2.test_data[0].username)
        await register2.Fill_Email_Address(emailWithTimestamp)
        await register2.click_SignUp()
        await page.waitForSelector(register2.password);
        await register2.fill_password('123456')
        await register2.select_Date_of_Birth('10', 'May', '1990')
        await register2.click_gender_male()
        await register2.Select_checkBox1()
        await register2.select_checkBox2()
        await register2.fill_FirstName('Kartik')
        await register2.Fill_last_name('jangid')
        await register2.Fill_Company_Name('Test Company')
        await register2.fill_Address('123 Main St')
        await register2.fill_Country('United States')
        await register2.fill_State('California')
        await register2.fill_city('San Francisco')
        await register2.Fill_Zipcode('12345')
        await register2.Fill_Mobile_number('1234567890')   
        await register2.Fill_Create_Account()
    })
    test.afterEach(async ({page})=>{
        await page.close()
    })
})


