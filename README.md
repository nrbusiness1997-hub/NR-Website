# NR Capitals website (Hindi + English) + Admin

## Chalane ka tareeka
1. Node.js 18+ install karein (nodejs.org -> LTS).
2. Is folder me terminal kholein.
3. `.env.example` ko copy karke `.env` banayein aur ADMIN_USER / ADMIN_PASS badlein.
4. `node server.js`   (ya `npm start`) - koi `npm install` ki zaroorat nahi.
5. Browser me:
   - Website: http://localhost:3000
   - Admin:   http://localhost:3000/admin   (login popup me .env wala user/password)

## Folder
server.js        -> server (visit, event, demo-booking API + admin login)
public/          -> website files (index.html, style.css, i18n.js, app.js, poster.jpg, demo.mp4) + admin.css, admin.js
views/admin.html -> admin page (sirf login ke baad dikhta hai)
data/            -> apne aap banta hai; visits/events/demos yahin save hote hain (backup rakhein)

## Hindi / English
Website: upar "English / हिन्दी" button. Text badalna ho to public/i18n.js me hi aur en dono me edit karein.
Admin: wahi button admin page par bhi hai (public/admin.js).

## Telegram alert (optional)
@BotFather se bot banayein -> TELEGRAM_BOT_TOKEN, apna chat id -> TELEGRAM_CHAT_ID (.env me).

## Render par deploy
Start Command: node server.js
Environment: ADMIN_USER, ADMIN_PASS, TRUST_PROXY=1
Dhyan: Render free plan par disk permanent nahi hota - data/ restart par ud sakta hai.
Isliye Persistent Disk lagayein, ya Telegram alerts ON rakhein taaki bookings kahin aur bhi save rahein.
