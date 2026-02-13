# وب‌سایت رسمی مسجد جامع میناب

## Masjed Jameh Minab Official Website

وب‌سایت رسمی مسجد جامع میناب - برنامه‌های مذهبی، آموزشی، فرهنگی و اجتماعی

### ویژگی‌ها (Features)

✅ **طراحی مدرن و رسپانسیو** - Modern & Responsive Design
✅ **پشتیبانی کامل از فارسی و RTL** - Full Persian & RTL Support
✅ **طرح رنگی سبز و سفید** - Green & White Color Scheme
✅ **صفحات متنوع** - Multiple Pages:
  - خانه (Home) with hero slider
  - معرفی مسجد (About)
  - برنامه‌ها (Programs)
  - اخبار (News)
  - آموزش (Education)
  - رسانه (Media Gallery)
  - مشارکت (Participation)
  - خیریه (Charity)
  - تماس (Contact)
  - جستجو (Search)
✅ **اجزای تعاملی** - Interactive Components:
  - Swiper slider for hero section
  - Responsive navigation with dropdowns
  - Contact and registration forms
  - Prayer times display
  - Persian date/calendar
  - Google Maps integration

### فناوری‌ها (Technologies)

- **Next.js 14.2.3** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful UI components
- **Swiper** - Modern slider library
- **React Icons** - Icon library
- **date-fns-jalali** - Persian date formatting
- **Vazirmatn Font** - Persian web font

### نصب و راه‌اندازی (Installation & Setup)

1. **Install dependencies:**
```bash
yarn install
```

2. **Run development server:**
```bash
yarn dev
```

3. **Open in browser:**
```
http://localhost:3000
```

4. **Build for production:**
```bash
yarn build
```

5. **Start production server:**
```bash
yarn start
```

### ساختار پروژه (Project Structure)

```
/app
├── app/
│   ├── layout.js              # Root layout with Persian font
│   ├── page.js                # Home page
│   ├── globals.css            # Global styles with RTL support
│   ├── about/                 # About pages
│   ├── programs/              # Programs pages
│   ├── news/                  # News pages
│   ├── education/             # Education pages
│   ├── media/                 # Media gallery pages
│   ├── participation/         # Participation pages
│   ├── charity/               # Charity pages
│   ├── contact/               # Contact pages
│   ├── search/                # Search page
│   └── not-found.js           # 404 page
├── components/
│   ├── Header.js              # Main navigation
│   ├── Footer.js              # Footer component
│   └── ui/                    # shadcn/ui components
├── lib/
│   ├── dummy-data.js          # Static data for content
│   ├── persian-date.js        # Persian date utilities
│   ├── prayer-times.js        # Prayer times utilities
│   └── utils.js               # Utility functions
├── package.json
├── tailwind.config.js     # Tailwind configuration
└── README.md
```

### ویژگی‌های کلیدی (Key Features)

#### 1. **هدر (سرصفحه) - Header**
- توپبار با لوگو، نام مسجد، تاریخ شمسی و اوقات شرعی
- منوی ناوبری با پشتیبانی از منوی چند سطحی
- منوی همبرگری برای موبایل
- لینک‌های شبکه‌های اجتماعی

#### 2. **صفحه اصلی - Home Page**
- اسلایدر بزرگ با تصاویر و تیترها
- دکمه‌های دسترسی سریع
- معرفی مسجد
- برنامه‌های مسجد
- آخرین اخبار
- آموزش و معارف
- گالری تصاویر
- مشارکت و خیریه
- نقشه و اطلاعات تماس

#### 3. **فرم‌ها - Forms**
- فرم ثبت‌نام در فعالیت‌ها
- فرم تماس با مسجد
- فرم پیشنهادات و انتقادات

#### 4. **فوتر - Footer**
- اطلاعات مسجد
- لینک‌های سریع
- خدمات مسجد
- شبکه‌های اجتماعی
- فرم عضویت در خبرنامه

### توضیحات مهم (Important Notes)

- **دیتابیس** - This is a frontend-only project with **dummy/static data**
- **No backend** - No database, APIs, or authentication implemented
- **Forms are static** - Form submissions show alerts only (not saved)
- **Images** - Using Unsplash placeholder images
- **Maps** - Embedded Google Maps with dummy coordinates
- **Ready for integration** - Easy to connect to a backend/CMS later

### سفارشی‌سازی (Customization)

#### تغییر رنگ‌ها (Change Colors)
Edit `/app/app/globals.css`:
```css
--primary: 142 76% 36%;  /* Green color */
--secondary: 142 30% 90%;  /* Light green */
```

#### به‌روزرسانی داده‌ها (Update Content)
Edit `/app/lib/dummy-data.js` to change:
- News items
- Programs
- Education content
- Gallery images
- Slider content

#### تغییر فونت (Change Font)
Edit `/app/app/layout.js` to use a different Google Font.

### مجوز‌ها (License)

This project is created for educational purposes.

### پشتیبانی (Support)

For questions or issues, please contact the development team.

---

**ساخته شده با ❤️ برای مسجد جامع میناب**  
**Built with ❤️ for Masjed Jameh Minab**
