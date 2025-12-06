
# كتيبة العربي — مشروع كامل (Node.js + Express + MongoDB + JWT)

محتوى المشروع: واجهة Frontend بسيطة + Backend حقيقي مع تسجيل دخول باستخدام JWT، وأدوار: student, teacher, secretary.

## تشغيل محلياً

1. ثبت Node.js و MongoDB (أو استخدم MongoDB Atlas).
2. انسخ المشروع ثم:
```bash
cd keteibat-elaraby
npm install
cp .env.example .env
# عدل متغيرات .env (MONGO_URI, JWT_SECRET, PORT)
npm run dev
```

## ملاحظات
- ملفات الواجهة في `public/`
- نقاط النهاية في `routes/`
- موديلات في `models/`

