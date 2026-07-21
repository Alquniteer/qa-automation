const { test, expect } = require('@playwright/test');

const timestamp = Date.now();
const testUser = {
  name: 'Test User',
  email: `testuser_${timestamp}@test.com`,
  password: 'Test@1234',
};

// TC-01: Happy Path
test('TC-01 | تسجيل مستخدم جديد بنجاح', async ({ page }) => {
  await page.goto('https://automationexercise.com');
  await page.click('a[href="/login"]');
  await page.fill('input[data-qa="signup-name"]', testUser.name);
  await page.fill('input[data-qa="signup-email"]', testUser.email);
  await page.click('button[data-qa="signup-button"]');
  await page.check('#id_gender1');
  await page.fill('input[data-qa="password"]', testUser.password);
  await page.selectOption('select[data-qa="days"]', '10');
  await page.selectOption('select[data-qa="months"]', 'January');
  await page.selectOption('select[data-qa="years"]', '1995');
  await page.fill('input[data-qa="first_name"]', 'Test');
  await page.fill('input[data-qa="last_name"]', 'User');
  await page.fill('input[data-qa="address"]', '123 Test Street');
  await page.selectOption('select[data-qa="country"]', 'United States');
  await page.fill('input[data-qa="state"]', 'California');
  await page.fill('input[data-qa="city"]', 'Los Angeles');
  await page.fill('input[data-qa="zipcode"]', '90001');
  await page.fill('input[data-qa="mobile_number"]', '0501234567');
  await page.click('button[data-qa="create-account"]');
  await expect(page.locator('h2[data-qa="account-created"]')).toContainText('Account Created');
});

// TC-02: إيميل مسجل مسبقاً
test('TC-02 | رسالة خطأ عند إيميل موجود', async ({ page }) => {
  await page.goto('https://automationexercise.com/login');
  await page.fill('input[data-qa="signup-name"]', 'Existing User');
  await page.fill('input[data-qa="signup-email"]', 'existing@test.com');
  await page.click('button[data-qa="signup-button"]');
  await expect(page.locator('p:has-text("Email Address already exist!")')).toBeVisible();
});

// TC-03: حقول فارغة
test('TC-03 | منع التسجيل بدون بيانات', async ({ page }) => {
  await page.goto('https://automationexercise.com/login');
  await page.click('button[data-qa="signup-button"]');
  await expect(page).toHaveURL(/login/);
});