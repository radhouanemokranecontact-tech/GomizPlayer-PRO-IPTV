# تقرير نسخة وصف GitHub — GomizPlayer PRO IPTV v2.0.14

## 1) الغرض
وصف جاهز للنشر على GitHub بـ**الإنجليزية والعربية** يغطي جميع الخصائص والميزات، مع **صور واجهة فقط** (لا بث ولا شعارات ولا محتوى قنوات)، وب**دون أي تكرار للصور**.

## 2) الملفات المُنتَجة
| الملف | المحتوى |
|---|---|
| `README.md` | الوصف الرئيسي ثنائي اللغة (EN ثم AR): مقدمة، **معرض صور مشترك واحد**، محركات التشغيل، المصادر/EPG، التسجيل/الجدولة/التنزيل، أدوات PRO، الأمان والخصوصية، التثبيت والتحديث، البناء، الترخيص |
| `docs/RELEASE_DESCRIPTION.md` | نص جاهز لصفحة **Releases → v2.0.14** باللغتين، بجدول الأصول والأحجام وبصمات SHA-256، **دون تضمين صور** (يُحيل إلى معرض `README.md` لتفادي التكرار) |
| `docs/images/` | 6 لقطات واجهة فريدة (906.9 KB): `home.png`, `sources.png`, `pro.png`, `multiview.png`, `downloads.png`, `settings-general.png` |

## 3) سياسة الصور (حسب طلبك)
- **لا صور قنوات إطلاقاً**: حُذفت لقطات البث والشعارات وأسماء القنوات (`live-playback.png`, `live-video.png`, `recordings.png`, `movies.png`) من `docs/images/` ومن كل روابط Markdown.
- **لا تكرار للصور**: معرض واحد فقط في `README.md` (#screenshots) تعرض كل صورة مرة واحدة، والقسم العربي يُحيل إليه برابط بدل إعادة عرض الصور. تحققتُ من عدم وجود ملفات مكررة في `docs/images/` (6 بصمات SHA-256 مختلفة)، و`docs/RELEASE_DESCRIPTION.md` لا يضمّن أي صورة.
- لا توجد أسماء سيرفرات أو روابط مزوّدي IPTV أو بيانات اعتماد في أي ملف وصف.

## 4) أثر الحجم والتغليف
- `electron-builder.yml` يضمّن فقط `out/**/*`, `assets/**/*`, `package.json`, `sample/**/*` + `extraResources`.
- مجلد `docs/` (بما فيه `docs/images/`) **لا يُضمَّن في ملفات التثبيت**، فلا يؤثر على حجم Setup (211.75 MB) ولا Portable (194.49 MB).

## 5) بصمات الأصول (من آخر بناء ناجح `npm run release`)
| الملف | الحجم | SHA-256 |
|---|---:|---|
| `GomizPlayer-PRO-IPTV-Setup-2.0.14.exe` | 211.75 MB | `2805B18725B906CE11BC25155CFD2C601A367812A1019CB34EABE1F078AEAF8E` |
| `GomizPlayer-PRO-IPTV-Portable-2.0.14.exe` | 194.49 MB | `C0234A35575BF39EB5148A9BFBB182762F07D9D24F840B14BD29A74FE115CCD3` |
| `latest.yml` (موقّع Ed25519) | 472 B | `F0ECA6EFD452A06ACD90622B7DE93BCC0D554DCA962B0AE3B1D4AC80279894C8` |
| `portable-latest.yml` (موقّع Ed25519) | 478 B | `79C9B9221CBDD3D91CEF7D458054B5D8E93BD3B604A68BA3858BD658C4828170` |

## 6) التحقق والحالة
- آخر `npm run release`: خروج `0`، `49/49` اختبار، فحص البنية وTypeScript سليمان، كلا الملفين `latest.yml` و`portable-latest.yml` موقّعان ومُتحقَّق منهما.
- كل الروابط في الوصف نسبية وتطابق الملفات الموجودة فعلياً.
- **لم يُرفع أي شيء إلى GitHub**؛ هذه ملفات محلية جاهزة للمراجعة فقط.

## 6.1) تحسينات الحوكمة المُضافة بعد المقارنة
- `SECURITY.md`: سياسة أمان ثنائية اللغة، نطاق، إبلاغ خاص عبر GitHub Security Advisories، تدابير تصميمية، وقيود معروفة (غياب Authenticode).
- `SHA256SUMS.txt` يُولَّد آلياً في `scripts/release.mjs` لكل أصول الإصدار الأربعة.
- `SHA256SUMS.txt` في جذر المستودع وفي Release `v2.0.14` (بصمات الأصول الأربعة، مطابقة لـ `digest` الذي يُبلّغ عنه GitHub لكل أصل).
- `docs/update-public-key.pem`: المفتاح العام فقط (آمن للنشر) للتحقق من توقيع Manifestات في CI.
- `.github/workflows/ci.yml` و`.github/workflows/release.yml`: **حارس سلامة الإصدار** (لأن المستودع ينشر النسخة المبنية فقط لا الكود المصدري المغلق): يتحقق من وجود ملفات الحوكمة، ويطابق بصمات أصول Release مع `SHA256SUMS.txt`، ويتحقق من توقيع Ed25519 لملفي `latest.yml` و`portable-latest.yml` عبر `scripts/verify-release-integrity.mjs` بلا أي تبعيات npm، بصلاحيات دنيا وActions مثبّتة بـ SHA وجدولة يومية. البناء والتوقيع المحلي يتمّان عبر `npm run release` من شجرة المصدر الخاصة.

## 7) ملاحظة قانونية
الوصف يوضّح أن الترخيص **مغلق (All Rights Reserved / UNLICENSED)**، وأن ملفات Windows غير موقّعة بـ Authenticode (تحذير SmartScreen متوقع)، بينما ملفات التحديث موقّعة Ed25519 ومحمية بـ`sha512`.
