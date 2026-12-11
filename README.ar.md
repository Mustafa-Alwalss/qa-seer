<div dir="rtl">

<p align="center">
  <img width="512" height="512" alt="الشعار" src="https://github.com/user-attachments/assets/b229ab22-387e-48f0-a8a0-d07633166e6c" />
</p>

<h1 align="center">قصير | Qa-seer</h1>

<p align="center">
  <a href="README.md">English</a> | <b>العربية</b>
</p>

تطبيق ويب لاختصار الروابط وتوجيه المستخدمين إلى الوجهة الصحيحة.

## تقنيات الواجهة الأمامية
- React مع Vite
- TypeScript
- Bootstrap
- Axios

## تقنيات الواجهة الخلفية
- Java
- Spring Boot
- PostgreSQL

## Docker
يحتوي هذا المشروع على أربع حاويات: اثنتان لقاعدة البيانات (PostgreSQL وpgAdmin) واثنتان للواجهة الأمامية والواجهة الخلفية.

## كيف يعمل
يمكن للمستخدم استخدام الواجهة الأمامية أو استدعاء الـ API مباشرة. تتحقق الواجهة الخلفية أولاً من صحة الرابط للتأكد من أنه سليم، ثم تُنشئ `shortCode` فريدًا يُستخدم لإعادة توجيه المستخدم إلى الرابط الأصلي. لكل رابط مختصر مدة صلاحية يختارها المستخدم (بالدقائق أو الأيام)؛ فتحفظ الواجهة الخلفية الروابط في قاعدة البيانات وتتحقق دوريًا من الروابط المنتهية وتعلّمها كغير نشطة.

## متغيرات البيئة

لتشغيل هذا المشروع، ستحتاج إلى إضافة متغيرات البيئة التالية إلى ملف `.env` الخاص بك

*في جذر المشروع*

### لـ PostgreSQL

`DB_USER`

`DB_PASSWORD`

`DB_NAME`

### لـ pgAdmin
`PGADMIN_EMAIL`

`PGADMIN_PASSWORD`

### للواجهة الخلفية (Spring Boot)
`CORS_ORIGIN`

### للواجهة الأمامية
عليك إنشاء ملف `.env` آخر داخل مجلد الواجهة الأمامية

`VITE_API_BASE_URL`        ← أصل الـ API للواجهة الخلفية (مثال: `https://qa-seer.onrender.com`)
`VITE_APP_BASE_URL`        ← أصل موقع الواجهة الأمامية (يُستخدم للروابط المختصرة القابلة للمشاركة `/:shortCode`)

## نقاط نهاية الـ API

#### إنشاء رابط مختصر

<div dir="ltr">

```http
  POST /api/urls/
```

</div>

مثال على جسم الطلب

<div dir="ltr">

```json
{
  "originalUrl": "https://example.com",
  "isItInMinutes": false,
  "amount": 7
}
```

</div>

#### البحث

<div dir="ltr">

```http
  GET /api/urls/{shortCode}
```

</div>

| المعامل | النوع | الوصف |
| :------ | :---- | :---- |
| `shortCode` | `string` | الرمز المختصر الذي تم إنشاؤه |

#### إعادة التوجيه

<div dir="ltr">

```http
 GET /goto/{shortCode}
```

</div>

## لقطات الشاشة

<img width="2560" height="1600" alt="لقطة شاشة 2026-07-16 الساعة 19-54-12 قصير" src="https://github.com/user-attachments/assets/edef8584-bb82-4e1c-b9a7-cda153cdbd02" />

<img width="1758" height="596" alt="لقطة شاشة 2026-07-16 الساعة 20-27-26" src="https://github.com/user-attachments/assets/47734a1f-f002-4946-ad7d-cf82f4cd1bed" />

<img width="2560" height="1447" alt="لقطة شاشة 2026-07-16 الساعة 19-56-23 قصير" src="https://github.com/user-attachments/assets/60f9f8e9-8132-4df3-b41a-5d3be2bf185d" />

<img width="2560" height="1600" alt="لقطة شاشة 2026-07-16 الساعة 20-23-14" src="https://github.com/user-attachments/assets/0e4ddb06-b83f-4a33-b7a8-7cc753ce7d72" />

<img width="2560" height="1552" alt="لقطة شاشة 2026-07-16 الساعة 20-24-25" src="https://github.com/user-attachments/assets/c6b565da-e378-4100-bd03-4e33fce5dd45" />

<img width="2560" height="1552" alt="لقطة شاشة 2026-07-16 الساعة 20-25-09" src="https://github.com/user-attachments/assets/38469433-6140-43d5-b3f4-1d03be590928" />

</div>
