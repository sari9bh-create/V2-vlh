# حزمة ملفات لوحة التحكم ونقطة التشغيل

تم تنظيم الملفات بمساراتها الصحيحة داخل مجلد `alliance-bot/`:

- `index.html` — واجهة لوحة التحكم الرئيسية
- `assets/styles.css` — تنسيق اللوحة ومعاينة بطاقة ديسكورد
- `assets/app.js` — منطق الأقسام والقنوات والقرعة والمهام
- `api/cron.js` — نقطة التشغيل التي يستدعيها `cron-job.org` كل دقيقة
- `api/config.js` — نقطة حفظ وقراءة الإعدادات مع Supabase
- `supabase-schema.sql` — سكربت إنشاء الجداول في Supabase SQL Editor
