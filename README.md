# Tecno Soft — موقع تكنو سوفت

موقع تعريفي لمركز **Tecno Soft** للتدريب على البرمجة والذكاء الاصطناعي، مقسّم إلى ثلاثة ملفات:

```
tecnosoft-web/
├── index.html      ← الصفحة والمحتوى (HTML)
├── styles.css      ← التنسيقات المخصصة (CSS)
├── script.js       ← السلايدر، الشات بوت، التفاعلات (JavaScript)
└── images/
    ├── logo.png     ← شعار الشركة (خلفية شفافة)
    └── slide-XX.jpg ← صور السلايدر وكروت الكورسات
```

## المكتبات المستخدمة (عبر CDN)
- [Tailwind CSS](https://tailwindcss.com) — للتنسيقات الأساسية (utility classes)
- [Iconify](https://iconify.design) — لأيقونات الواجهة
- [Google Fonts – Cairo](https://fonts.google.com/specimen/Cairo) — الخط العربي

بما إنها CDN، الموقع محتاج اتصال إنترنت عشان تظهر التنسيقات كاملة، وده طبيعي وشغال تمام على GitHub Pages أو أي استضافة.

## طريقة الرفع على GitHub

1. اعمل ريبو جديد على GitHub (مثلاً `tecnosoft-web`).
2. ارفع كل الملفات اللي جوه المجلد ده (`index.html`, `styles.css`, `script.js`, ومجلد `images` بالكامل) بنفس الهيكل.
3. لو عايز تفعّل استضافة مجانية مباشرة من GitHub:
   - روح لإعدادات الريبو (Settings) → قسم **Pages**.
   - اختار الفرع `main` والمجلد `/ (root)`.
   - احفظ، وهيديك رابط جاهز خلال دقيقة أو اتنين شكله زي:
     `https://<username>.github.io/tecnosoft-web/`

## ملاحظات
- كل روابط التواصل (واتساب، فيسبوك) شغالة على رقم `01099321173`، وأي تعديل عليها هتلاقيه في `index.html`.
- الشات بوت في `script.js` مبني بردود جاهزة (Rule-based) ومش محتاج أي مفتاح API.
