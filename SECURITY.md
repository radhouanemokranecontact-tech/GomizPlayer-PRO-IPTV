# Security Policy / سياسة الأمان

**Supported version / الإصدار المدعوم:** `2.0.14` (Windows x64).

## Reporting / الإبلاغ عن ثغرة
[Report privately via GitHub Security Advisories](https://github.com/radhouanemokranecontact-tech/GomizPlayer-PRO-IPTV/security/advisories/new) — **لا تفتح Issue عاماً** للثغرات أو للأسرار أو لمفاتيح التوقيع.
الرد المستهدف خلال **7 أيام**. أرفق: الإصدار، خطوات التكاثر، الأثر، وأي سجلات **مُطهَّرة من بيانات الاعتماد**.

للإبلاغ بالعربية: استخدم نفس رابط GitHub (خاص) أو البريد الرسمي في صفحة الملف الشخصي بالمستودع.

## Scope / النطاق
- `src/main/infrastructure/network/net-guard.js` و`ffmpeg-proxy.js`: حماية SSRF، DNS rebinding، إعادة التوجيه، تسريب الهيدرز.
- `src/main/ipc/*`: التحقق من مُرسل IPC، عزل `contextIsolation`/`sandbox`/CSP، سجل قراءة الملفات المسموح بها، Factory Reset.
- `src/main/security/*`: تشفير `safeStorage`، تجزئة `scrypt`، تحديد معدل PIN.
- `src/main/features/updates/*` و`scripts/sign-update-manifest.js`: توقيع Ed25519، `sha512`، منع الرجوع، `UpdateGuard`.
- `src/main/features/recording/*` و`downloads.js`: حدود الحجم/التوازي، سلامة MP4، مسارات الإخراج.

## Design measures / التدابير التصميمية
- brutes: `http:`/`https:` فقط لمسارات FFmpeg والتنزيل؛ التحقق من **عنوان الاتصال الفعلي** لا الفحص المسبق فقط؛ إعادة التحقق من كل قفزة؛ رفض عناوين خاصة/loopback/metadata (IPv4/IPv6/NAT64/6to4)؛ `lan` يخصّص المضيف الأولي فقط عند اختيار المستخدم.
- إزالة الهيدرز الحساسة عند تغيير `origin` (بروتوكول+مضيف+منفذ)، وفشل مغلق على HTTPS CONNECT عند وجود هيدرز حساسة.
- كل قنوات IPC الـ106 تتحقق من `event.sender.id`؛ لا `nodeIntegration`، `sandbox: true`، CSP بلا `unsafe-eval`.
- كلمات مرور المصادر تُشفَّر بـ`safeStorage` ولا تُعاد للـ renderer؛ PIN يُخزَّن كـ`scrypt` + salt ويُقارن بـ`timingSafeEqual` مع تأخير أُسّي وقفل مؤقت.
- السجلات والتشخيصات تُمسح فيها بيانات الاعتماد والتوكنز؛ تصدير النسخ الاحتياطية يزيل كلمات المرور.
- **التحديثات**: `latest.yml` و`portable-latest.yml` موقّعان Ed25519 بمفتاح عام مضمّن، مع مطابقة `sha512` و`size` ومنع الرجوع و`UpdateGuard`؛ الفحص تلقائي عند الإقلاع，**والتنزيل/التثبيت بموافقة المستخدم فقط**. بصمات الأصول في `SHA256SUMS.txt`.

## Known limitations / قيود معروفة
- **ملفات Windows غير موقّعة بـ Authenticode** لعدم توفر شهادة Code Signing؛ قد يظهر تحذير SmartScreen. توقيع الـ Manifest لا يعوّض توقيع الكود، لكنه يحمي سلسلة التحديث.
- مفتاح التوقيع الخاص (`update-private-key.pem`) وملف `gomiz-release.jks` **خارج المستودع** ولا يشاركان أبداً.
- القياس عن بُعد معطّل افتراضياً؛ لا يُجمع أي محتوى مشاهدة أو قوائم.

## Out of scope / خارج النطاق
- الثغرات في أنظمة تشغيل Windows أو في برامج طرف ثالث مضمّنة (`mpv`, `FFmpeg`, `hls.js`, `dash.js`, `mpegts.js`) تُبلَّغ لموردّيها، مع إمكانية إبلاغنا لتحديث النسخة المضمّنة.
- روابط/محتوى مزوّدي IPTV الذين يضيفهم المستخدم؛ المشغل محايد ولا يوزّع قوائم أو محتوى.

---
*Last updated: 2026-12-30 — v2.0.14*
