const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 100 });
  const page = await browser.newPage();
  page.setDefaultTimeout(180000); // 3 dakika timeout

  // Giriş
  await page.goto('http://localhost:3000');
  await page.fill('input[placeholder="Kullanıcı Adı"]', 'admin');
  await page.fill('input[placeholder="Şifre"]', 'admin123');
  await page.click('button:has-text("Giriş")');
  await page.waitForTimeout(5000);

  // Modüller sekmesine git
  await page.click('.nav-item:has-text("Modüller")');
  await page.waitForTimeout(3000);

  for (let i = 1; i <= 5; i++) {
    console.log(`💡 Modül ${i} ekleniyor...`);

    // Yeni Modül butonuna bas
    const newModuleBtn = await page.waitForSelector('button:has-text("Yeni Modül")', { state: 'visible' });
    await newModuleBtn.click();

    // Modül adı inputu
    const moduleInput = await page.waitForSelector('input[placeholder="Modül Adı"]', { state: 'visible' });
    await moduleInput.fill(`Test Modül ${i}`);

    // Kaydet butonuna bas
    const saveModuleBtn = await page.waitForSelector('button:has-text("Kaydet")', { state: 'visible' });
    await saveModuleBtn.click();
    await page.waitForTimeout(3000);

    // Yeni eklenen modülün üstüne tıkla
    const addedModule = await page.waitForSelector(`.module-row:has-text("Test Modül ${i}")`, { state: 'visible' });
    await addedModule.click();
    await page.waitForTimeout(2000);

    // Konu ekleme
    for (let j = 1; j <= 3; j++) {
      console.log(`   ➕ Konu ${j} ekleniyor...`);

      const newTopicBtn = await page.waitForSelector('button:has-text("Yeni Konu")', { state: 'visible' });
      await newTopicBtn.click();

      const topicInput = await page.waitForSelector('input[placeholder="Konu Adı"]', { state: 'visible' });
      await topicInput.fill(`Test Konu ${i}.${j}`);

      const topicSaveBtn = await page.waitForSelector('button:has-text("Kaydet")', { state: 'visible' });
      await topicSaveBtn.click();
      await page.waitForTimeout(2000);
    }
  }

  console.log('✅ Tüm modül ve konular eklendi!');

  // Çıkış
  const logoutBtn = await page.waitForSelector('button:has-text("Çıkış")', { state: 'visible' });
  await logoutBtn.click();
  console.log('✅ Çıkış yapıldı');

  await browser.close();
})();
