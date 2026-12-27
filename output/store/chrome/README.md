# Chrome Web Store Listing Assets & Reference (v3.2.3)

## Asset Upload Mapping

| Chrome Web Store Slot | File | Spec |
| --- | --- | --- |
| **رمز المتجر (Store icon)** | `chrome-store-icon-128.png` | `128×128` PNG (RGBA with 16px safe padding) |
| **لقطات شاشة بجميع اللغات (1)** | `chrome-screenshot-1-dashboard.png` | `1280×800` PNG 24-bit RGB (no alpha) |
| **لقطات شاشة بجميع اللغات (2)** | `chrome-screenshot-2-timeline.png` | `1280×800` PNG 24-bit RGB (no alpha) |
| **لقطات شاشة بجميع اللغات (3)** | `chrome-screenshot-3-features.png` | `1280×800` PNG 24-bit RGB (no alpha) |
| **مربّع ترويجي صغير (Small promo tile)** | `chrome-promo-small-440x280.png` | `440×280` PNG 24-bit RGB (no alpha) |
| **المربّع الترويجي الأكبر (Marquee promo tile)** | `chrome-promo-marquee-1400x560.png` | `1400×560` PNG 24-bit RGB (no alpha) |

> **Package file to upload:** `hajb-v3.2.3.zip` from GitHub Release `v3.2.3` (`https://github.com/2-sa/hajb/releases/tag/v3.2.3`).

---

## تفاصيل المنتج — العربية (`ar`, تلقائية)

- **عنوان الحِزمة:** `One Click Block for X / Twitter`
- **ملخّص الحِزمة:** `احظر أو اكتم الحسابات وأخفِ المنشورات ونظّف روابط X وتويتر من التتبع عند النسخ. إعدادات محلية بلا جمع بيانات.`
- **الفئة:** الأدوات (Tools / Productivity)
- **محتوى للبالغين:** لا (غير محدد)
- **عنوان URL للصفحة الرئيسية:** `https://github.com/2-sa/hajb`
- **عنوان URL للدعم:** `https://github.com/2-sa/hajb/issues`

### الوصف (العربية)

```text
One Click Block for X / Twitter إضافة خفيفة تساعدك على إدارة خطّك الزمني على X وتويتر بسرعة وهدوء، وتعمل محليًا بالكامل دون حساب إضافي أو اشتراك أو جمع بيانات.

أهم الميزات:
• حظر أو كتم بنقرة واحدة: اختر الإجراء المفضّل (حظر أو كتم) من لوحة الإضافة، واستخدم الزر المضاف بجانب قائمة الخيارات داخل كل منشور لتنفيذه فورًا دون فتح القوائم المتعددة.
• زر «غير مهتم» مستقل: أخفِ المنشورات غير المرغوبة وحسّن توصيات خطّك الزمني بضغطة واحدة.
• تنظيف روابط المنشورات تلقائيًا عند النسخ: عند نسخ رابط منشور داخل X أو تويتر (بما فيه زر «نسخ الرابط»)، تُزال معاملات التتبع المعروفة (a وs وt وref_src وref_url وutm_*) تلقائيًا مع الحفاظ على المعاملات الأخرى وعلامات الترقيم المحيطة بالرابط، ودون الحاجة لصلاحية قراءة الحافظة.
• تحكم مستقل ومرن: أوقف جميع الأزرار بمفتاح رئيسي واحد أو تحكّم بكل زر على حدة؛ الأزرار المعطّلة تُزال من الصفحة فورًا مع حفظ تفضيلاتك.
• دعم العربية والإنجليزية: تعمل مع واجهتي X العربية والإنجليزية، وتعتمد لوحة التحكم على لغة المتصفح مع العربية كخيار احتياطي.

الأداء والخصوصية:
• بلا عملية خلفية (0 MB Background RAM): لا تحتوي الإضافة على Background Script أو Service Worker.
• استهلاك منخفض جدًا للمعالج والذاكرة: تتوقف مراقبة الخط الزمني تلقائيًا عند إخفاء التبويب أو تعطيل الأزرار، وتبدأ عند document_idle مع تجاهل التحديثات النصية المتكررة والعناصر الجانبية.
• خصوصية تامة: تستخدم صلاحية storage فقط لحفظ إعداداتك محليًا داخل المتصفح. لا تجمع أو ترسل أي بيانات، ولا تستخدم تحليلات أو خدمات خارجية أو شيفرات عن بُعد.
```

---

## English Store Listing (Optional)

### Description (English)

```text
One Click Block for X / Twitter is a lightweight browser extension for managing your X / Twitter timeline calmly and quickly. Everything runs locally with no account, subscription, background process, or data collection.

Key features:
• One-click Block or Mute: Choose Block or Mute in the popup dashboard, then use the button next to each post menu to act instantly without clicking through nested menus.
• Standalone "Not interested" button: Dismiss unwanted posts and tune your recommendations in one tap.
• Automatic tracking removal on copy: Copying an X/Twitter post link (including through "Copy link") automatically strips known tracking parameters (a, s, t, ref_src, ref_url, and utm_*) while keeping meaningful query parameters and surrounding punctuation intact — with no clipboard read permission required.
• Flexible controls: Pause everything with a master toggle or enable each button independently. Disabled buttons are removed from the DOM immediately while your preferences stay saved.
• Bilingual support: Works with both English and Arabic X interfaces.

Performance & privacy:
• Zero background overhead: No background script or service worker.
• Minimal CPU & memory footprint: Loads at document_idle, skips pure text updates and non-timeline chrome, and pauses observation when tabs are hidden or buttons are disabled.
• Local only: Uses only the storage permission to keep your settings on your device. No analytics, external requests, remote code, or data collection.
```

---

## Privacy Practices Tab (ممارسات الخصوصية)

### Single purpose description
```text
Helps users manage their X/Twitter timeline with one-click block, mute, and not-interested controls, and strips tracking parameters from copied X/Twitter post links.
```

### Permission justification — `storage`
```text
Stores the user's local UI preferences (master toggle, selected account action: block or mute, and visibility toggles for each timeline button) using chrome.storage.local. No personal or browsing data is collected or transmitted.
```

### Host permission / content script justification
```text
Static content scripts run only on explicit HTTPS X/Twitter web app hosts (x.com, www.x.com, mobile.x.com, pro.x.com, and twitter.com equivalents) to inject one-click timeline buttons and clean tracking parameters from copied post URLs in place.
```

### Remote code
- **Are you using remote code?** `No, I am not using remote code`

### Data usage disclosures
- Check **none** of the data collection categories (no user data is collected, sold, or transferred).
- Certify compliance with the Chrome Web Store Developer Program Policies.
- Privacy policy URL (if requested): `https://github.com/2-sa/hajb#readme`
