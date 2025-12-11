// getChatId.js
const axios = require('axios');
require('dotenv').config();

const token = process.env.TELEGRAM_BOT_TOKEN;

async function getUpdates() {
  try {
    const res = await axios.get(`https://api.telegram.org/bot${token}/getUpdates`);
    console.log('Telegram güncellemeleri:', res.data);
  } catch (e) {
    console.error('Hata oluştu:', e.message);
  }
}

getUpdates();
