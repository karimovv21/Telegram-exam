//@ts-ignore
import "./main.css";
import axios from "axios";

const form: HTMLFormElement = document.querySelector("form")!;
const nameInp: HTMLInputElement = document.querySelector("#name")!;
const numInp: HTMLInputElement = document.querySelector("#num")!;
const btn: HTMLButtonElement = document.querySelector("#btn")!;

const BOT_TOKEN = "8823729886:AAG1LEO1RO-bAnnBljLfNjxTkxmj1rw8Q30";
const CHAT_ID = "7993728703";
const TELEGRAM_API = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

async function sendToTelegram(username: string, phoneNumber: string) {
    const message = `📝 Yangi ro'yxatdan o'tuvchi:\n\n👤 Ism: ${username}\n📱 Raqam: ${phoneNumber}`;
    
    try {
        await axios.post(TELEGRAM_API, {
            chat_id: CHAT_ID,
            text: message,
            parse_mode: "HTML"
        });
        alert("✅ Xabar Telegramga yuborildi!");
    } catch (error) {
        console.error("Xato:", error);
        alert("❌ Xabar yuborishda xato!");
    }
}

btn.addEventListener("click", async (e: Event) => {
    e.preventDefault();
    
    const username = nameInp.value.trim();
    const phoneNumber = numInp.value.trim();
    
    if (!username || !phoneNumber) {
        alert("⚠️ Iltimos, barcha maydonlarni to'ldiring!");
        return;
    }
    
    await sendToTelegram(username, phoneNumber);
    
    form.reset();
});