# تقرير الصحة الشامل — GomizPlayer PRO IPTV v2.0.15

**التاريخ:** 2026-12-30 · **المستودع:** `radhouanemokranecontact-tech/GomizPlayer-PRO-IPTV` · **الإصدار المنشور:** `v2.0.15`

---

## 1) الملخص التنفيذي

المشغل **سليم تشغيلياً وجاهز للإنتاج** ضمن نطاقه (Windows x64، توزيع نسخة مبنية مغلقة المصدر). اجتاز 49/49 اختباراً، وبُني بحجم 406.27 MB للملفين معاً (أقل من سقف 450 MB)، وخضع لاختبارات بصرية ووظيفية فعلية على بث حقيقي 1080p (HLS.js وlibmpv بـ`d3d11va`)، بما في ذلك التسجيل والجدولة وأدوات PRO ومسار التحديث الموقّع للنسختين Setup وPortable.

**أكبر خطر متبقٍ ليس في الكود بل في التوقيع التجاري للملف التنفيذي (Authenticode)**، يليه كون المصدر مغلقاً (لا تدقيق خارجي). أُغلقت فجوات الحوكمة (سياسة أمان، بصمات، CI حارس سلامة، قوالب Issues/PR) بالكامل.

| المحور | التقييم | الحكم |
|---|---:|---|
| الأمان | **8.8 / 10** | قوي جداً؛ يُخصم لغياب Authenticode و`unsafe-inline` وغلق المصدر |
| الميزات والخصائص | **9.2 / 10** | عريضة ومُختبرة؛ يُخصم لمنصة واحدة ومسار mpv الخارجي غير الموصّل |
| الهندسة ومنهجية التطوير | **8.5 / 10** | منضبطة؛ يُخصم لمونوليثية الواجهة وعدم استضافة بناء CI (مصدر مغلق) |
| الحوكمة والامتثال | **8.5 / 10** | مكتملة لمستودع مغلق؛ لا شهادة توقيع كود |
| جاهزية الإصدار | **9.3 / 10** | CI أخضر، 5 أصول موثّقة، تحديث موقّع للنسختين |

---

## 2) الصحة الأمنية (Security Posture)

### 2.1 ما أُثبت بالفحص
| الطبقة | الآلية | الدليل |
|---|---|---|
| عزلRenderer | `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`، CSP بلا `unsafe-eval` | `src/main/index.ts`, `src/renderer/index.html`, `check:structure` |
| IPC | **106 قناة** تتحقق من `event.sender.id` عبر `assertTrustedSender`، و7 اشتراكات حدث | `src/main/ipc/*.ts`, `src/preload/capabilities/`، اختبارات العقود |
| SSRF | `guardedLookup` يتحقق من **عنوان الاتصال الفعلي** (لا الفحص المسبق فقط): IPv4/IPv6/NAT64/6to4/loopback/metadata، إعادة تحقق من كل قفزة، `lan` يخصّص المضيف الأولي فقط | `src/main/infrastructure/network/net-guard.js`، `ffmpeg-proxy.js` |
| تسريب الاعتماد | `stripAuthHeaders` عند تغيير `origin` (بروتوكول+مضيف+منفذ)، فشل مغلق على HTTPS CONNECT | `net-guard.js`، `ffmpeg-proxy.js` |
| بيانات الاعتماد | كلمات مرور Xtream بـElectron `safeStorage` + ترحيل عند الإقلاع، PIN بـ`scrypt` + `timingSafeEqual` + تأخير أُسّي وقفل 5 دقائق بعد 10 محاولات | `src/main/security/secrets.js`, `src/main/pro/ipc.js` |
| الملفات | سجل قراءة بموافقة المستخدم (`file-access.js`)، حماية مسارات Factory Reset، تقييد `shell:showItem` بالمجلدات المملوكة | `src/main/ipc/bootstrap.ts` |
| السجلات | تنظيف كلمات المرور/التوكنز/`proxyUrl` قبل الكتابة والتصدير | `diagnosticsLog`, `exportDiagnostics` |
| التحديثات | Ed25519 على `latest.yml` و`portable-latest.yml` بمفتاح عام مضمّن + `sha512` + منع الرجوع + `UpdateGuard` (لقطة + كشف فشل الإقلاع) + تحقق تلقائي بعد 8s بموافقة التنزيل/التثبيت | `src/main/ipc/updates.ts`, `manifest-verify.js`, `scripts/sign-update-manifest.js` |
| سلامة الإصدار | `SHA256SUMS.txt` يطابق `digest` الذي يعلنها GitHub، وCI يتحقق يومياً من الأصول وتوقيعي Manifest | `.github/workflows/ci.yml`, `scripts/verify-release-integrity.mjs` |

### 2.2 اختبارات اختراق/سلامة أُجريت
- **Manifest مزوّر** (حذف `signature:`) → `check()` رفض بـ`not-signed` ✅
- **Portable update:** تنزيل 203,974,134 B مع مطابقة `sha512` بالضبط ✅
- **تحديث Setup:** `sha512` و`size` مطابقان لـ`latest.yml` ✅
- **أصول Release الخمسة:** بصمات SHA-256 متطابقة مع `SHA256SUMS.txt` ✅

### 2.3 القيود الأمنية المعلنة
1. **لا Authenticode** لملفات `.exe` (لا شهادة Code Signing) → تحذير SmartScreen موثّق في `README.md` و`SECURITY.md`.
2. `style-src 'unsafe-inline'` في CSP (لأوراق الأنماط only، لا السكربتات).
3. المصدر مغلق → لا يمكن للغير تدقيقه؛ `SECURITY.md` يوفّر إبلاغاً خاصاً بدلاً من ذلك.
4. HTTPS CONNECT في وكيل FFmpeg لا يسمح بإزالة الهيدرز داخل النفق؛ المصدر يزيلها مسبقاً (fail-closed).

---

## 3) الصحة الوظيفية والميزات

### 3.1 المحركات (مُختبرة على النسخة المبنية)
| المحرك | النتيجة العملية |
|---|---|
| HLS.js | ✅ 1920×1080 على قناة حقيقية، `readyState=4`، Buffer 12s، تبديل جودة |
| **libmpv مضمّن** | ✅ `hwdec=d3d11va`، `vo=gpu`، 1920×1080، `timePos` يتقدّم (مع بث Xtream الحقيقي) |
| التبديل HLS.js ↔ MPV ↔ HLS.js | ✅ سلس دون توقف أو أخطاء Console |
| DASH.js | ✅ 1920×1080 (بث اختباري عام) |
| MPEG-TS.js | ◐ يُنشأ المحرك؛ لم يُحسم بمصدر TS/FLV كامل (استُخدم مقطع `.ts` واحداً) |
| HTML5 | ✅ MP4 مباشر |
| mpv خارجي | ◐ `mpv.exe` مكتشف، لكن لا يُطلَق من الواجهة (`list/stop` فقط) |

> ملاحظة تاريخية: الشاشة السوداء التي ظهرت مع libmpv في اختبار بثوط Mux العامة كانت **خاصة بتلك البثوط**، لا بالمحرك؛ تأكد ذلك باختبار Xtream الحقيقي.

### 3.2 الميزات المؤكَّدة
- **المصادر:** 6,438 قناة Xtream حُمّلت بنجاح، M3U محلي (15 عنصراً)، تحديث، تصنيف تلقائي، تشفير، ذاكرة دون اتصال.
- **EPG/Catch-up:** XMLTV حتى 60 MB، ربط قنوات، قوالب Catch-up.
- **التسجيل:** اختار 1080p تلقائياً من المزوّد، أنتج MP4 مُفحَص `moov` + فك ترميز (16.2 MB / 12s، و2.68 MB / 10s على قناة حقيقية).
- **الجدولة:** `scheduled → recording → done` تلقائياً مع استمرار بعد إعادة التشغيل.
- **PRO:** فحص صحة عميق (3 سليم / 2 ميت من 5)، إخفاء الميتة، حجر ذكي، failover، organizer، reports، dupes، parental PIN، catchup، تصدير M3U.
- **الواجهة:** EN/AR، 13 مساراً، Multiview (4 تخطيطات)، ودجّتات، إعدادات 7 تبويبات، نسخ احتياطي، تشخيصات، تصفير مصنع.
- **القياس:** **0 أخطاء Console** في كل اختبارات التشغيل.

---

## 4) منهجية التطوير والهندسة

### 4.1 البنية
```
src/main/       # features / pro / infrastructure / security / ipc  (TypeScript + CJS/JS)
src/preload/    # 11 وحدة capability + legacy-api (contextBridge)
src/renderer/   # 35 سكربت كلاسيكي بترتيب ثابت + CSS + vendor
src/shared/     # تصنيف الوسائط والبروتوكولات (مشترك)
```
- فصل واضح بين `features` و`infrastructure` و`security`، وحقن تبعيات (DI) في `Scheduler` و`createRecordingCoordinator` و`createFfmpegProxy` لتسهيل الاختبار.
- `scripts/copy-runtime-store.mjs` ينسخ 49 زوجاً من الوحدات إلى `out/`، و`scripts/check-structure.mjs` يفرض العقود البنيوية (102 ملف، 106 قناة، 35 سكربت، 11 capability، بلا ملفات مكررة أو `.bak` أو `unsafe-eval`).

### 4.2 الاختبارات والجودة
| النوع | العدد | الحالة |
|---|---:|---|
| Contract + Unit (`npm run test:contracts`) | **49/49 ناجح** | ✅ |
| Integration (CDP/سكربتات حيّة) | 53 | سُجّلت في الأرشيف الخارجي بعد التنظيف |
| Isolated acceptance | 7 | سُجّلت في الأرشيف الخارجي |
| فحص بنيوي + TypeScript | — | ✅ بلا أخطاء |
| فحوص بصرية/محركات/تسجيل/تحديث | 4 حزم آلية مخصّصة | ✅ |

### 4.3 خط الإصدار
`npm run release` → `check:structure` → `typecheck` → `test:contracts` → `build` → `electron-builder --publish never` → توقيع `latest.yml` + `portable-latest.yml` → `verify-build.mjs` → توليد `SHA256SUMS.txt` → طباعة أمر الرفع **دون رفع تلقائي**.

### 4.4 الحوكمة والمستودع
`SECURITY.md` · `CODE_OF_CONDUCT.md` · `LICENSE` (مغلق) · `README.md` ثنائي اللغة · قوالب Issue/PR · `.github/workflows/ci.yml` (حارس سلامة الإصدار، Actions مثبّتة بـ SHA، صلاحيات دنيا، جدولة يومية) · `.github/workflows/release.yml` · **CI run `52663333591` ناجح**.
الأرشيف الثقيل (`reports/` ~1.9 GB، `tests/isolated/`، `.cleanup-rollback-*.zip`) نُقل خارج المشروع إلى `GomizArchive\` دون حذف، وأدوات البناء/المراقبة في `AppData\Local\GomizTools`.

---

## 5) الإصدار المنشور v2.0.15
| الأصل | الحجم | SHA-256 |
|---|---:|---|
| `GomizPlayer-PRO-IPTV-Setup-2.0.15.exe` | 211.75 MB | `2805b18725b906ce11bc25155cfd2c601a367812a1019cb34eabe1f078aeaf8e` |
| `GomizPlayer-PRO-IPTV-Portable-2.0.15.exe` | 194.52 MB | `c0234a35575bf39eb5148a9bfbb182762f07d9d24f840b14bd29a74fe115ccd3` |
| `latest.yml` | 472 B | `f0eca6efd452a06acd90622b7de93bcc0d554dca962b0ae3b1d4ac80279894c8` |
| `portable-latest.yml` | 478 B | `79c9b9221cbdd3d91cef7d458054b5d8e93bd3b604a68ba3858bd658c4828170` |
| `SHA256SUMS.txt` | 375 B | `693dbef55aeb398b66969249f286e8916185497ce813e1d9f39e3adde36a01a7` |

المجموع التنفيذي **406.27 MB** (< 450 MB)، والتحديث التلقائي فعّال للنسختين (Setup عبر `latest.yml`، Portable عبر `portable-latest.yml`) بفحص عند الإقلاع وموافقة المستخدم.

---

## 6) خطة التحسين اللاحقة (اختيارية، لا تمنع الإصدار)
| الأولوية | البند | الجدوى |
|---|---|---|
| P1 | توفير شهادة **Authenticode** وتوقيع `electron-builder` عبر Secret | يزيل تحذير SmartScreen ويرفع الثقة عند التثبيت |
| P2 | تقسيم `app.js` (163 KB) و`player.js` (124 KB) وإزالة تبعيات React غير المستخدمة | يخفّض تكلفة الصيانة |
| P3 | تراجع تلقائي من libmpv إلى HTML5 إن بقي `time-pos` فارغاً > 5s | يحمي من الشاشة السوداء مع بثوط غير متوافقة |
| P3 | تقييد `style-src` بـ nonces بدل `unsafe-inline` | تشديد CSP |
| P3 | توصيل أو إزالة مسار mpv الخارجي، وإكمال التحقق من MPEG-TS ببث كامل | سدّ ثغرتين وظيفيتين صغيرتين |
| P3 | استضافة شجرة المصدر في مستودع **خاص** لتشغيل CI بناء فعلي | أتمتة البناء دون كشف الكود |

## 7) الحكم النهائي
**المشغل في حالة صحية ممتازة:** أمان طبقي متقدم، ميزات تشغيل وتسجيل متفوّقة مقارنة بالبدائل الخفيفة، منهجية بناء وتحقق منضبطة، وحوكمة مستودع مكتملة. النقطة الوحيدة المؤثرة خارجياً هي **غياب توقيع كود Windows**، وهي مُوثَّقة بوضوح ويمكن سدّها مستقبلاً دون تعديل أي سلوك في التطبيق.

