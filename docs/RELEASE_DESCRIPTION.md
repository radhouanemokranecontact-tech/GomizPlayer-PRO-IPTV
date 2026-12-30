# GomizPlayer PRO IPTV — v2.0.14

[English](#english) · [العربية](#العربية) · [Full description & UI screenshots / الوصف الكامل ومعرض الواجهة](../README.md#screenshots)

---

<a id="english"></a>
## English

**GomizPlayer PRO IPTV v2.0.14** — a private, local-first IPTV desktop player for Windows x64 (Electron 45). Bring your own M3U / M3U8 playlists or Xtream Codes portal; no account, no bundled channels, telemetry off by default.

### Highlights
- **Playback engines**: hls.js, mpegts.js, dash.js, HTML5 native, and **embedded libmpv** (`koffi` + Win32 child HWND, `d3d11va` hardware decoding) — switch between HTML5/HLS and MPV in one click during playback.
- **Sources & EPG**: M3U / Xtream Codes with scheduled refresh, offline cache, encrypted credentials (`safeStorage`), XMLTV up to 60 MB, channel mapping and Catch-up / Timeshift.
- **Recording & scheduler**: picks the highest HLS rendition that keeps up with live time, validates every network hop through a loopback proxy, verifies MP4 `moov` + decode (with repair), and persists scheduled recordings across restarts.
- **Downloads**: 2-concurrent queue, 10 GB cap, pause/resume, restart recovery, HLS/DASH capture via FFmpeg.
- **PRO tools**: deep stream health scans (Library Doctor), hide dead channels, smart quarantine, automatic failover, dedupe, organizer, channel-change reports, parental PIN (scrypt + rate limiting), M3U export.
- **Interface**: EN / AR, Multiview (1×2, 2×2, 1+3, 3×2), clock / weather / prayer-time widgets, themes & accents, profiles, favorites, history and resume.
- **Security & updates**: strict CSP + sandboxed renderer, trusted-sender IPC, connect-time SSRF/DNS guard, redacted logs, factory-reset path guard, **Ed25519-signed update manifests** (`latest.yml` and `portable-latest.yml`) with anti-rollback and crash-recovery `UpdateGuard`. Automatic update check 8 s after launch; **download & install require your confirmation**.

### Assets
| File | Size | SHA-256 |
|---|---:|---|
| `GomizPlayer-PRO-IPTV-Setup-2.0.14.exe` | 211.75 MB | `2805B18725B906CE11BC25155CFD2C601A367812A1019CB34EABE1F078AEAF8E` |
| `GomizPlayer-PRO-IPTV-Portable-2.0.14.exe` | 194.49 MB | `C0234A35575BF39EB5148A9BFBB182762F07D9D24F840B14BD29A74FE115CCD3` |
| `latest.yml` (signed, Setup updates) | 472 B | `F0ECA6EFD452A06ACD90622B7DE93BCC0D554DCA962B0AE3B1D4AC80279894C8` |
| `portable-latest.yml` (signed, Portable updates) | 478 B | `79C9B9221CBDD3D91CEF7D458054B5D8E93BD3B604A68BA3858BD658C4828170` |

Install the **Setup** for classic installation and in-app self-updating, or run **Portable** with no installation (it checks `portable-latest.yml`, downloads the new portable beside your file after approval, and launches it).

> **Integrity:** SHA-256 checksums of all four assets are in `SHA256SUMS.txt`. Vulnerabilities can be reported privately via [SECURITY.md](../SECURITY.md).
> **SmartScreen:** Windows executables are **not Authenticode code-signed**; Windows may show an "unknown publisher" warning on first run. Update manifests are cryptographically signed and hash-verified.
> **License:** Proprietary / All Rights Reserved (`UNLICENSED`) — see [LICENSE](../LICENSE). Bundled mpv, FFmpeg, hls.js, mpegts.js and dash.js keep their own licenses.

---

<a id="العربية"></a>
## العربية

**GomizPlayer PRO IPTV v2.0.14** — مشغّل IPTV خاص ومحلي لنظام Windows x64 (Electron 45). تضيف قوائم M3U/M3U8 أو بوابة Xtream Codes الخاصة بك؛ بلا حساب، بلا قنوات مضمّنة، والقياس عن بُعد معطّل افتراضياً.

### أبرز الميزات
- **محركات التشغيل**: hls.js وmpegts.js وdash.js وHTML5 و**libmpv مضمّن** (`koffi` + نافذة Win32 فرعية بفك ترميز عتادي `d3d11va`)، مع تبديل بنقرة واحدة بين HTML5/HLS وMPV أثناء التشغيل.
- **المصادر والدليل**: M3U وXtream Codes مع تحديث مجدول وذاكرة دون اتصال وتشفير كلمات المرور عبر `safeStorage`، ودليل XMLTV حتى 60 MB وربط القنوات وCatch-up/Timeshift.
- **التسجيل والجدولة**: يختار أعلى جودة HLS تواكب البث، يتحقق من كل قفزة عبر وكيل محلي، يفحص `moov` وفك ترميز MP4 مع إصلاح، ويحفظ الجدولة بعد إعادة التشغيل.
- **التنزيل**: طابور بـ2 نشاط، سقف 10 GB، إيقاف/استئناف، استعادة بعد الإغلاق، وتنزيل HLS/DASH عبر FFmpeg.
- **أدوات PRO**: فحص عميق لصحة القنوات، إخفاء الميتة، حجر ذكي، تبديل احتياطي، إزالة التكرار، تنظيم، تقارير القوائم، رقابة أبوية بـPIN مشفّر، وتصدير M3U.
- **الواجهة**: EN/AR، Multiview (1×2 / 2×2 / 1+3 / 3×2)، دجّتات الساعة والطقس وأوقات الصلاة، ثيمات، ملفات تعريف، مفضلة وسجل واستئناف.
- **الأمان والتحديثات**: CSP صارم وعزلRenderer وتحقق من مُرسل IPC، حماية SSRF عند الاتصال، سجلات مُطهّرة، حماية تصفير المصنع، **ملفات تحديث موقّعة Ed25519** (`latest.yml` و`portable-latest.yml`) مع منع الرجوع وحارس تراجع، تحقق تلقائي بعد 8 ثوانٍ من الإقلاع **بموافقتك على التنزيل والتثبيت**.

### الملفات
| الملف | الحجم | SHA-256 |
|---|---:|---|
| `GomizPlayer-PRO-IPTV-Setup-2.0.14.exe` | 211.75 MB | `2805B18725B906CE11BC25155CFD2C601A367812A1019CB34EABE1F078AEAF8E` |
| `GomizPlayer-PRO-IPTV-Portable-2.0.14.exe` | 194.49 MB | `C0234A35575BF39EB5148A9BFBB182762F07D9D24F840B14BD29A74FE115CCD3` |
| `latest.yml` (موقّع — تحديث Setup) | 472 B | `F0ECA6EFD452A06ACD90622B7DE93BCC0D554DCA962B0AE3B1D4AC80279894C8` |
| `portable-latest.yml` (موقّع — تحديث Portable) | 478 B | `79C9B9221CBDD3D91CEF7D458054B5D8E93BD3B604A68BA3858BD658C4828170` |

> **سلامة الملفات:** بصمات SHA-256 للأصول الأربعة في `SHA256SUMS.txt`، ويمكن الإبلاغ عن الثغرات بشكل خاص عبر [SECURITY.md](../SECURITY.md).
> **تنبيه SmartScreen:** الملفات التنفيذية **غير موقّعة بشهادة Code Signing**، وقد يظهر تحذير «ناشر غير معروف» عند أول تشغيل؛ ملفات التحديث موقّعة ومتحقَّق من تجزئتها.
> **الترخيص:** مغلق / جميع الحقوق محفوظة (`UNLICENSED`) — راجع [LICENSE](../LICENSE).
