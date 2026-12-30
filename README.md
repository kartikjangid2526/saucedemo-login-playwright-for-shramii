# Sauce Demo Login Automation (Playwright)

Automated login tests for Sauce Demo using Playwright and TypeScript.

## Test Cases Covered
1. Valid login (`standard_user`) - verifies redirect to `inventory.html` and `Products` heading.
2. Locked out user (`locked_out_user`) - verifies login is refused with the locked-out error message.
3. Wrong password - verifies login is refused with the invalid credentials error message.

## How to Run
```bash
git clone [https://github.com/kartikjangid2526/saucedemo-login-playwright-for-shramii.git](https://github.com/kartikjangid2526/saucedemo-login-playwright-for-shramii.git)
cd saucedemo-login-playwright-for-shramii
npm install
npx playwright install
npx playwright test tests/shramiiLogin.spec.ts
```

> Note: This repository also contains other Playwright practice files, so please run `tests/shramiiLogin.spec.ts` using the command above.  