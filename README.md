# GomizPlayer PRO IPTV

**A private, local-first IPTV desktop player for Windows — مشغّل IPTV محلي وخاص لنظام Windows**

[English](#english) · [العربية](#العربية) · [Downloads / التحميل](https://github.com/radhouanemokranecontact-tech/GomizPlayer-PRO-IPTV/releases) · [Version 2.0.15]

---

<a id="english"></a>
## English

GomizPlayer PRO IPTV is a modular Electron desktop player built for playing **your own** M3U playlists and Xtream Codes portals. No account, no bundled channel list, no telemetry by default — your playlists, EPG, and viewing history stay on your machine. Bundled **mpv / libmpv** and **FFmpeg** give you hardware-accelerated playback, reliable HLS recording, and scheduled capture.

<a id="screenshots"></a>
### Screenshots / لقطات الشاشة
*UI-only screenshots — no channel streams, logos or provider content are shown.*

| Home & language | Sources & XMLTV setup |
|---|---|
| ![Home](docs/images/home.png) | ![Sources](docs/images/sources.png) |

| PRO Tools — Library Doctor & failover | Multiview 2×2 |
|---|---|
| ![PRO Tools](docs/images/pro.png) | ![Multiview](docs/images/multiview.png) |

| Downloads | Settings (EN / AR, themes, location) |
|---|---|
| ![Downloads](docs/images/downloads.png) | ![Settings](docs/images/settings-general.png) |

### Playback engines
| Engine | Use |
|---|---|
| **hls.js** | Adaptive HLS live/VOD with quality switching, buffer & latency stats |
| **mpegts.js** | MPEG-TS / FLV live streams |
| **dash.js** | MPEG-DASH manifests |
| **HTML5 native** | Direct MP4 / local files |
| **Embedded libmpv** (`koffi` + Win32 child HWND) | Hardware decoding (`d3d11va`), custom HTTP headers, toggle in one click from the engine pill; auto-fallback-ready |
| **External mpv.exe** | Bundled and detected for external use |

### Sources, EPG & library
- **M3U / M3U8 / Xtream Codes** with scheduled refresh, offline cache, and automatic media classification (Live / Movies / Series).
- Per-item `User-Agent`, `Referer`, `Origin` headers; adult-content hints; duplicate-safe SHA-1 keys.
- **XMLTV EPG** up to 60 MB (URL or local `.xml`/`.gz`), channel-to-programme mapping, offline fallback, and **Catch-up / Timeshift** URL templates.
- Multiple profiles, favorites, watch history, resume progress, search, and My Movies & Series.

### Recording, scheduler & downloads
- **One-click recording** picks the highest HLS rendition that keeps up with live time, routes FFmpeg through a **validating loopback proxy** (SSRF-safe on every redirect), sends a graceful `q` to flush, and checks the MP4 `moov` atom + decodability (with repair fallback).
- **Scheduled recording** persists across restarts, wakes dynamically near start/end times, queues overlapping jobs, and marks `scheduled → recording → done/failed`.
- **Downloads** queue (2 concurrent, 10 GB cap), pause/resume, restart recovery, and HLS/DASH capture via FFmpeg.
- Screenshots, export/copy, storage statistics, backups, diagnostics export, and guarded **Factory Reset**.

### PRO tools
- **Library Doctor**: deep HLS health scans (concurrency + cancel), hide dead channels, smart quarantine after repeated failures.
- **Automatic failover**, dedupe clusters, smart organizer (country/language/quality/group), and channel-change reports.
- **Parental controls** with an independent scrypt-hashed PIN, rate limiting & temporary lockout, keyword/group blocks.
- Catch-up URL builder, M3U export, and offline cache.

### Security & privacy
- `contextIsolation`, `sandbox`, strict CSP (no `unsafe-eval`), trusted-sender IPC checks on all 106 channels, allowed-read file registry.
- Connect-time DNS guard against SSRF (private/loopback/metadata IPv4 & IPv6, DNS rebinding), redirect re-validation, and auth-header stripping on cross-origin hops.
- Xtream passwords encrypted with Electron `safeStorage`; PINs hashed with `scrypt` + `timingSafeEqual`; logs & diagnostics redacted.
- **Signed updates**: `latest.yml` (Setup) and `portable-latest.yml` (Portable) carry an Ed25519 signature verified against the embedded public key before any download, with anti-rollback and a crash-detecting `UpdateGuard`.
- Updates are checked automatically 8 s after launch; **downloading and installing require your confirmation** (no silent updates).
- Telemetry is **disabled by default**. Asset hashes are published in `SHA256SUMS.txt`; vulnerabilities can be reported privately via [SECURITY.md](SECURITY.md). GitHub Actions continuously verifies that published Release assets still match `SHA256SUMS.txt` and that both update manifests carry valid Ed25519 signatures.

### Install & updates
| File | Notes |
|---|---|
| `GomizPlayer-PRO-IPTV-Setup-2.0.15.exe` | Standard installer (optional path); self-updates via `latest.yml` |
| `GomizPlayer-PRO-IPTV-Portable-2.0.15.exe` | Portable, no install; checks `portable-latest.yml`, downloads the new portable beside your file after approval, then launches it |

> **SmartScreen note:** Windows binaries are **not Authenticode code-signed**, so Windows may show an "unknown publisher" warning on first run. Update manifests are still cryptographically signed and hash-verified.

### Build from source
Requires **Node.js 24 LTS** on Windows x64:
```powershell
npm ci
npm run release
```
`npm run release` runs structure checks, typecheck, 49 contract/unit tests, Vite build, electron-builder, Ed25519 manifest signing, and final size/hash verification. The private signing key stays **outside** the repo (`../GomizSigning/update-private-key.pem` or `GOMIZ_UPDATE_PRIVATE_KEY`). Nothing is uploaded automatically.

### Support & conduct
Use the [bug report](https://github.com/radhouanemokranecontact-tech/GomizPlayer-PRO-IPTV/issues/new/choose) template and **redact all credentials and private provider URLs**; see [SECURITY.md](SECURITY.md) for private vulnerability reports and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for community rules. Source code is closed; PRs are limited to docs/translations/checksums.

### License
**Proprietary / All Rights Reserved** (`UNLICENSED`) — see [LICENSE](LICENSE). Bundled third-party components (mpv, FFmpeg, hls.js, mpegts.js, dash.js, Electron) remain under their own licenses.

---

<a id="العربية"></a>
## العربية

**GomizPlayer PRO IPTV** مشغّل IPTV لسطح المكتب (Windows x64) مبني على Electron، مصمّم لتشغيل **قوائمك أنت** (M3U / Xtream Codes) بخصوصية كاملة: لا حساب إلزامي، لا قنوات مضمّنة، ولا قياس عن بُعد افتراضياً. بياناتك (القوائم، دليل البرامج، السجل) تبقى على جهازك. يأتي مع **mpv / libmpv** و**FFmpeg** مضمّنين لتسريع عتادي وتسجيل موثوق.

### معرض الصور
[انظر معرض لقطات الواجهة أعلاه (صورة واحدة لكل شاشة، دون تكرار)](#screenshots)

### محركات التشغيل
- **HLS.js** للبث المباشر والفيديو التكيفي مع تبديل الجودة وإحصاءات الـ Buffer والتأخير.
- **mpegts.js** لبث MPEG-TS / FLV، و**dash.js** لـ MPEG-DASH، و**HTML5** للملفات المباشرة.
- **libmpv مضمّن** عبر `koffi` ونافذة Win32 فرعية: فك ترميز عتادي (`d3d11va`)، دعم الهيدرز المخصّصة، وتبديل بنقرة واحدة من شارة المحرك أثناء التشغيل.
- **mpv.exe خارجي** مضمّن ومكتشف.

### المصادر والدليل والمكتبة
- **M3U / M3U8** و**Xtream Codes** مع تحديث مجدول، ذاكرة تخزين مؤقت دون اتصال، وتصنيف تلقائي (مباشر / أفلام / مسلسلات).
- دعم هيدرز `User-Agent` و`Referer` و`Origin` لكل عنصر، ومفاتيح SHA-1 تمنع تكرار القنوات.
- **دليل XMLTV** حتى 60 MB (رابط أو ملف محلي)، ربط القنوات بالبرامج، رجوع للكاش عند انقطاع الشبكة، و**Catch-up / Timeshift**.
- ملفات تعريف، مفضلة، سجل مشاهدة، استئناف التشغيل، بحث، و«أفلامي ومسلسلاتي».

### التسجيل والجدولة والتنزيل
- **تسجيل بنقرة واحدة** يختار أعلى جودة HLS تواكب البث المباشر، ويمرّر FFmpeg عبر **وكيل محلي يتحقق من كل قفزة** ضد SSRF، ويُغلق بـ`q` لضمان تفريغ الملف، ثم يتحقق من `moov` وفك الترميز مع إصلاح تلقائي.
- **جدولة التسجيل** تصمد بعد إعادة التشغيل، تستيقظ قبل الموعد، تُصطف المهام المتداخلة، وتسجّل الحالات `scheduled → recording → done/failed`.
- **التنزيل**: طابور (2 نشاط، سقف 10 GB)، إيقاف/استئناف، استعادة بعد الإغلاق، وتنزيل بث HLS/DASH عبر FFmpeg.
- لقطات شاشة، نسخ احتياطي، إحصاءات تخزين، تصدير تشخيصات، وتصفير مصنع محمي.

### أدوات PRO
- **Library Doctor**: فحص عميق للقنوات بتوازي مع الإلغاء، إخفاء القنوات الميتة، وحجر ذكي بعد تكرار الفشل.
- **التبديل الاحتياطي التلقائي**، كشف التكرار، التنظيم حسب البلد/اللغة/الجودة/المجموعة، وتقارير تغيّر القوائم.
- **رقابة أبوية** برمز PIN مستقل مشفّر بـ`scrypt` مع تحديد معدل المحاولات، وحظر بالكلمات والمجموعات.
- بناء روابط Catch-up، تصدير M3U، وذاكرة تعمل دون اتصال.

### الأمان والخصوصية
- عزل `contextIsolation` و`sandbox` وCSP صارم بلا `unsafe-eval`، وتحقق من مُرسل جميع 106 قناة IPC، وسجل قراءة ملفات مقيّد.
- **حماية SSRF عند لحظة الاتصال** (عناوين خاصة/محلية/metadata IPv4 وIPv6 وDNS rebinding) مع إعادة التحقق من كل إعادة توجيه وإزالة الهيدرز الحساسة عند تغيير المصدر.
- تشفير كلمات مرور Xtream عبر `safeStorage`، وتجزئة PIN بـ`scrypt` + `timingSafeEqual`، وتنظيف السجلات من الأسرار.
- **تحديثات موقّعة**: `latest.yml` (Setup) و`portable-latest.yml` (Portable) يحملان توقيع Ed25519 يُتحقق منه قبل أي تنزيل، مع منع الرجوع للإصدارات الأقدم وحارس تراجع عند فشل الإقلاع.
- يُتحقق من التحديث **تلقائياً عند الإقلاع بعد 8 ثوانٍ**، لكن **التنزيل والتثبيت يتطلبان موافقتك** (لا تحديث صامت).
- القياس عن بُعد **معطّل افتراضياً**. بصمات الأصول منشورة في `SHA256SUMS.txt`، ويمكن الإبلاغ عن الثغرات بشكل خاص عبر [SECURITY.md](SECURITY.md). تتحقق GitHub Actions دورياً من تطابق أصول الإصدار المنشورة مع `SHA256SUMS.txt` ومن صحة توقيع Ed25519 لملفي التحديث.

### التثبيت والتحديث
| الملف | الملاحظة |
|---|---|
| `GomizPlayer-PRO-IPTV-Setup-2.0.15.exe` | تثبيت اختياري المسار، يتحدّث ذاتياً عبر `latest.yml` |
| `GomizPlayer-PRO-IPTV-Portable-2.0.15.exe` | محمول بلا تثبيت، يتحقق من `portable-latest.yml` ويُنزّل النسخة الجديدة بجانب ملفك بعد موافقتك ثم يفتحها |

> **تنبيه SmartScreen:** ملفات Windows **غير موقّعة بشهادة Code Signing**، وقد يظهر تحذير «ناشر غير معروف» عند أول تشغيل؛ ملفات التحديث موقّعة ومُتحقَّق من تجزئتها.

### البناء من المصدر
يتطلب **Node.js 24 LTS** على Windows x64:
```powershell
npm ci
npm run release
```
يشغّل فحص البنية وTypeScript و49 اختباراً وبناء Vite وelectron-builder وتوقيع الملفات والتحقق النهائي، دون رفع أي شيء تلقائياً. يبقى مفتاح التوقيع الخاص **خارج المستودع** (`../GomizSigning/update-private-key.pem`).

### الدعم والسلوك
استخدم [قالب بلاغ الخطأ](https://github.com/radhouanemokranecontact-tech/GomizPlayer-PRO-IPTV/issues/new/choose) و**احذف كل بيانات الدخول وروابط المزوّدين الخاصة**؛ للثغرات الأمنية راجع [SECURITY.md](SECURITY.md)، ولقواعد المجتمع [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). الكود مغلق، وتُقبل PRs للتوثيق والترجمات والبصمات فقط.

### الترخيص
**مغلق المصدر / جميع الحقوق محفوظة** (`UNLICENSED`) — راجع [LICENSE](LICENSE). المكوّنات الطرف الثالث (mpv، FFmpeg، hls.js، mpegts.js، dash.js، Electron) تخضع لتراخيصها الخاصة.

