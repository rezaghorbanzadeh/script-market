// Shared product catalog, crisp SVG icons, plans (one-time & monthly AI), and cart state

const ICONS = {
  store: '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9l1.5-5h15L21 9M3 9h18M4.5 9v10a1 1 0 001 1h13a1 1 0 001-1V9M9 20v-6h6v6"/></svg>',
  spark: '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/></svg>',
  chat: '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"/></svg>',
  card: '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z"/></svg>',
  layout: '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"/></svg>',
  box: '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"/></svg>'
};

const PRODUCTS = [
  {
    id: 'shoes-shop-pro',
    title: 'اسکریپت فروشگاه‌ساز (نسخه حرفه‌ای)',
    subtitle: 'فروشگاه‌ساز ماژولار Laravel 13 و Filament 5 با ۳۵ ماژول مستقل و هوش مصنوعی',
    description:
      'یک سیستم فروشگاهی کامل و ماژولار برای راه‌اندازی هر نوع فروشگاه اینترنتی با پنل مدیریت Filament 5، تقویم شمسی، انبارداری هوشمند، باشگاه مشتریان، درگاه پرداخت ایرانی و دستیار هوش مصنوعی.',
    features: [
      'بیش از ۳۵ ماژول مستقل و قابل توسعه',
      'پنل مدیریت کامل با Filament 5 و تقویم شمسی',
      'تنوع رنگ و سایز، انبارداری لحظه‌ای و خروجی اکسل',
      'CRM یکپارچه، سیستم تسک‌دهی به کارکنان و چت داخلی پرسنلی (StaffChat)',
      'دستیار هوشمند مدیریت سیستم، گزارش فروش و ثبت انبار با عکس بارنامه'
    ],
    category: 'ecommerce',
    categoryLabel: 'فروشگاهی',
    price: 4900000,
    oldPrice: 6500000,
    badge: 'محصول اصلی',
    rating: '4.9',
    sales: 128,
    tech: ['Laravel 13', 'Filament 5', 'Livewire 4', 'Tailwind v4'],
    iconKey: 'store',
    previewCode: 'storefront.blade.php',
    plans: [
      {
        name: 'پکیج پایه فروشگاه‌ساز',
        tag: 'اقتصادی',
        price: 4900000,
        monthlyPrice: 0,
        desc: 'مناسب شروع کار و راه‌اندازی سریع فروشگاه اینترنتی',
        items: [
          'سورس‌کد کامل فروشگاه + پنل Filament 5',
          'درگاه پرداخت ایرانی و مدیریت سفارشات',
          'باشگاه مشتریان و کد تخفیف',
          'بدون ماژول انبارداری پیشرفته و هوش مصنوعی'
        ]
      },
      {
        name: 'پکیج فروشگاه‌ساز + انبارداری پیشرفته',
        tag: 'پرفروش‌ترین',
        featured: true,
        price: 6400000,
        monthlyPrice: 0,
        desc: 'شامل کنترل دقیق موجودی، تنوع رنگ و سایز و گزارش اکسل',
        items: [
          'تمام امکانات پکیج پایه + CRM و تیکتینگ',
          'ماژول انبارداری لحظه‌ای (Stock Ledger)',
          'سیستم تسک‌دهی به کارکنان و چت داخلی پرسنلی',
          'مدیریت نامحدود رنگ، سایز و خروجی اکسل'
        ]
      },
      {
        name: 'پکیج کامل + دستیار هوشمند مدیریت سیستم (AiAgent)',
        tag: 'هوشمند + اشتراک ماهانه',
        isAi: true,
        price: 7900000,
        monthlyPrice: 490000,
        desc: 'مدیریت انبار و فروش با دستیار هوشمند (متن و عکس بارنامه) + آماده اتصال به تلگرام و بله',
        items: [
          'تمام امکانات پکیج انبارداری پیشرفته',
          'گزارش فروش و بررسی ورودی/خروجی انبار با دستور متنی',
          'ارسال عکس بارنامه یا انبار برای کم و زیاد کردن خودکار موجودی',
          'آماده اتصال به ربات تلگرام و بله • اشتراک ماهانه ۴۹۰,۰۰۰ تومان'
        ]
      }
    ]
  },
  {
    id: 'ai-content-engine',
    title: 'ماژول تولید محتوا و سئو با هوش مصنوعی',
    subtitle: 'تولید خودکار توضیحات محصول، متاتگ سئو و مقالات بلاگ با پرامپت آماده',
    description:
      'با این ماژول بدون نیاز به نویسنده محتوا، تنها با وارد کردن نام محصول و چند کلیدواژه، توضیحات حرفه‌ای، متاتگ‌های سئو و مقالات بلاگ را در صف پردازش (Queue) تولید و منتشر کنید.',
    features: [
      'اتصال آماده به APIهای Gemini و OpenAI',
      'تولید خودکار Title، Meta Description و اسکیما',
      'اجرای غیرمسدودکننده در پس‌زمینه با Laravel Queue',
      'پشتیبانی کامل از لحن فارسی و ساختار فروشگاهی'
    ],
    category: 'ai',
    categoryLabel: 'هوش مصنوعی',
    price: 1850000,
    oldPrice: 2400000,
    badge: 'جدید',
    rating: '4.8',
    sales: 64,
    tech: ['OpenAI / Gemini', 'Laravel', 'Queue Jobs'],
    iconKey: 'spark',
    previewCode: 'AiContentJob.php',
    plans: [
      {
        name: 'نصب پایه ماژول (کلید API شخصی)',
        tag: 'تک‌دامنه',
        price: 1850000,
        monthlyPrice: 0,
        desc: 'سورس‌کد ماژول با اتصال به کلید API شخصی شما',
        items: ['سورس‌کد کامل ماژول AiContent', 'تولید متن محصول و متاتگ سئو', 'بدون اشتراک ماهانه (API شخصی)']
      },
      {
        name: 'ماژول + سرویس توکن مدیریت‌شده',
        tag: 'پیشنهادی',
        featured: true,
        isAi: true,
        price: 1850000,
        monthlyPrice: 350000,
        desc: 'بدون نیاز به تحریم‌شکن و کارت ارزی؛ اتصال آماده به مدل‌های روز',
        items: ['تمام امکانات نسخه پایه', 'اتصال مستقیم و پایدار به مدل‌های هوش مصنوعی', 'اشتراک ماهانه ۳۵۰,۰۰۰ تومان بابت مصرف توکن']
      },
      {
        name: 'پکیج آژانسی + چت‌بات فروش',
        tag: 'سازمانی',
        isAi: true,
        price: 3400000,
        monthlyPrice: 590000,
        desc: 'شامل دستیار پاسخگویی آنلاین به مشتریان در سایت',
        items: ['تولید محتوای نامحدود + چت‌بات هوشمند', 'استفاده در پروژه‌های متعدد', 'اشتراک ماهانه ۵۹۰,۰۰۰ تومان بابت API و پشتیبانی']
      }
    ]
  },
  {
    id: 'filament-crm-kit',
    title: 'پنل مدیریت مشتریان، تیکت و چت پرسنل',
    subtitle: 'سیستم تیکتینگ پیشرفته، چت داخلی تیمی و مدیریت تسک‌های روزانه',
    description:
      'تمام ارتباطات تیم پشتیبانی و مشتریان را در یک پنل یکپارچه مدیریت کنید. شامل سیستم تیکتینگ چنددپارتمانه، گفتگوی لحظه‌ای بین پرسنل و بورد پیگیری وظایف.',
    features: [
      'تیکتینگ پیشرفته با اولویت‌بندی و پیوست فایل',
      'چت داخلی لحظه‌ای تیمی با Laravel Reverb',
      'مدیریت وظایف و ارجاع تسک بین کارمندان',
      'کنترل دسترسی دقیق بر اساس نقش‌های کاربری'
    ],
    category: 'admin',
    categoryLabel: 'پنل مدیریت',
    price: 2200000,
    oldPrice: null,
    badge: 'پرفروش',
    rating: '4.9',
    sales: 93,
    tech: ['Filament 5', 'Spatie Roles', 'Reverb'],
    iconKey: 'chat',
    previewCode: 'StaffChatResource.php',
    plans: [
      {
        name: 'پکیج تیکتینگ و مشتریان',
        tag: 'پایه',
        price: 2200000,
        monthlyPrice: 0,
        desc: 'مدیریت کامل تیکت‌های مشتریان و دپارتمان‌ها',
        items: ['سیستم تیکتینگ چنددپارتمانه', 'پنل مدیریت مشتریان', 'نصب روی یک دامنه']
      },
      {
        name: 'پکیج تیکت + چت داخلی و تسک‌ها',
        tag: 'پرفروش‌ترین',
        featured: true,
        price: 3100000,
        monthlyPrice: 0,
        desc: 'اضافه شدن چت لحظه‌ای پرسنل و مدیریت وظایف تیم',
        items: ['تمام امکانات پکیج پایه', 'چت داخلی تیمی (StaffChat)', 'مدیریت تسک‌های روزانه پرسنل']
      },
      {
        name: 'پکیج تیمی + پاسخگوی هوشمند تیکت',
        tag: 'هوش مصنوعی',
        isAi: true,
        price: 3900000,
        monthlyPrice: 390000,
        desc: 'پیشنهاد خودکار پاسخ تیکت توسط دستیار هوش مصنوعی',
        items: ['تمام امکانات پکیج چت و تسک', 'پیش‌نویس هوشمند پاسخ تیکت‌ها', 'اشتراک ماهانه ۳۹۰,۰۰۰ تومان برای هوش مصنوعی']
      }
    ]
  },
  {
    id: 'iran-payment-kit',
    title: 'پکیج جامع درگاه پرداخت، کیف پول و باشگاه مشتریان',
    subtitle: 'اتصال آماده به شتابیت، سیستم امتیازدهی، کد تخفیف و کمپین فروش',
    description:
      'پکیج کامل مالی و وفاداری برای پروژه‌های لاراولی. شامل اتصال به تمام درگاه‌های بانکی ایران، کیف پول داخلی، امتیازدهی خودکار خرید و موتور کد تخفیف.',
    features: [
      'پشتیبانی از زرین‌پال، ملت، سامان و سایر درگاه‌ها',
      'کیف پول کاربر با ثبت تاریخچه تراکنش‌ها',
      'باشگاه مشتریان با تبدیل امتیاز به بن خرید',
      'تعریف کمپین‌های زمان‌دار با شمارشگر معکوس'
    ],
    category: 'ecommerce',
    categoryLabel: 'فروشگاهی',
    price: 1600000,
    oldPrice: 2100000,
    badge: 'تخفیف ویژه',
    rating: '4.7',
    sales: 112,
    tech: ['Shetabit', 'Jalali', 'Wallet API'],
    iconKey: 'card',
    previewCode: 'PaymentGateway.php',
    plans: [
      {
        name: 'ماژول درگاه پرداخت و کیف پول',
        tag: 'پایه',
        price: 1600000,
        monthlyPrice: 0,
        desc: 'اتصال به درگاه‌های ایرانی و کیف پول داخلی',
        items: ['اتصال به تمام درگاه‌های شتابیت', 'کیف پول با تاریخچه تراکنش', 'بدون هزینه ماهانه']
      },
      {
        name: 'پکیج + باشگاه مشتریان و کمپین',
        tag: 'محبوب',
        featured: true,
        price: 2450000,
        monthlyPrice: 0,
        desc: 'شامل امتیازدهی وفاداری و کمپین‌های فروش ویژه',
        items: ['تمام امکانات پکیج پایه', 'باشگاه مشتریان (Club) و تبدیل امتیاز', 'موتور کد تخفیف و شمارشگر کمپین']
      },
      {
        name: 'پکیج + تحلیل هوشمند فروش',
        tag: 'هوش مصنوعی',
        isAi: true,
        price: 3200000,
        monthlyPrice: 290000,
        desc: 'پیشنهاد کد تخفیف هوشمند به مشتریان در حال ریزش',
        items: ['تمام امکانات باشگاه مشتریان', 'ارسال پیشنهاد هوشمند به مشتریان', 'اشتراک ماهانه ۲۹۰,۰۰۰ تومان سرویس هوشمند']
      }
    ]
  },
  {
    id: 'saas-landing-pack',
    title: 'قالب لندینگ‌پیج معرفی محصول و SaaS',
    subtitle: 'طراحی راست‌چین مدرن با ۱۰ الگوی آماده نمایش ویدیو و جدول قیمت',
    description:
      'مجموعه‌ای از صفحات آماده و واکنش‌گرا با Tailwind CSS برای معرفی اسکریپت‌ها، اپلیکیشن‌ها و سرویس‌های اشتراکی با تمرکز بر نرخ تبدیل بالا.',
    features: [
      '۱۰ الگوی آماده برای معرفی ویژگی‌ها و ویدیو',
      'جدول مقایسه تعرفه‌ها و سوالات متداول',
      'فونت وزیرمتن و بهینه‌سازی کامل برای RTL',
      'کدنویسی تمیز و بدون وابستگی سنگین'
    ],
    category: 'landing',
    categoryLabel: 'قالب و رابط کاربری',
    price: 950000,
    oldPrice: null,
    badge: 'سبک و سریع',
    rating: '4.8',
    sales: 77,
    tech: ['Tailwind v4', 'Alpine.js', 'RTL Ready'],
    iconKey: 'layout',
    previewCode: 'landing-grid.html',
    plans: [
      {
        name: 'نسخه HTML / Tailwind آماده',
        tag: 'پایه',
        price: 950000,
        monthlyPrice: 0,
        desc: 'فایل‌های کامل HTML، CSS و JS آماده استفاده',
        items: ['۱۰ الگوی آماده صفحه معرفی', 'فونت وزیرمتن و سبد خرید کشویی', 'بدون هزینه ماهانه']
      },
      {
        name: 'نسخه Blade / Livewire متصل به پنل',
        tag: 'پیشنهادی',
        featured: true,
        price: 1650000,
        monthlyPrice: 0,
        desc: 'کامپوننت‌های آماده لاراول و پنل ویرایش متن',
        items: ['تمام صفحات نسخه HTML', 'تبدیل شده به Blade Components', 'پشتیبانی ۶ ماهه']
      },
      {
        name: 'نسخه + چت‌بات معرفی محصول',
        tag: 'هوش مصنوعی',
        isAi: true,
        price: 2300000,
        monthlyPrice: 250000,
        desc: 'دستیار هوشمند پاسخ به سوالات بازدیدکنندگان لندینگ',
        items: ['نسخه کامل لاراول + ویجت چت هوشمند', 'آموزش‌دیده روی مستندات محصول شما', 'اشتراک ماهانه ۲۵۰,۰۰۰ تومان سرویس AI']
      }
    ]
  },
  {
    id: 'cafe-qr-menu',
    title: 'اسکریپت منوساز دیجیتال کافه و رستوران (QR Menu)',
    subtitle: 'منوی اختصاصی با اسکن QR، سفارش سر میز، پنل آشپزخانه و پرداخت آنلاین',
    description:
      'یک سیستم کامل منوساز و سفارش‌گیری دیجیتال برای کافه‌ها و رستوران‌ها. مشتریان با اسکن QR روی میز منوی تصویری را می‌بینند، سفارش ثبت می‌کنند و وضعیت آماده‌سازی را لحظه‌ای دنبال می‌کنند.',
    features: [
      'تولید خودکار بارکد QR اختصاصی برای هر میز',
      'پنل آشپزخانه (KDS) و تغییر وضعیت سفارش',
      'امکان اتصال به درگاه پرداخت و باشگاه مشتریان کافه',
      'سفارشی‌سازی دسته‌بندی‌ها، مخلفات و موجودی روزانه'
    ],
    category: 'ecommerce',
    categoryLabel: 'اسکریپت آماده',
    price: 2900000,
    oldPrice: 3600000,
    badge: 'محبوب کافه‌ها',
    rating: '4.9',
    sales: 86,
    tech: ['Laravel 13', 'Filament 5', 'QR Code'],
    iconKey: 'store',
    previewCode: 'CafeMenuController.php',
    plans: [
      {
        name: 'پکیج پایه منوساز QR',
        tag: 'اقتصادی',
        price: 2900000,
        monthlyPrice: 0,
        desc: 'منوی دیجیتال کامل با بارکد میز و پنل مدیریت غذاها',
        items: ['منوی تصویری واکنش‌گرا + بارکد QR میزها', 'تغییر آنی قیمت و موجودی روزانه', 'بدون هزینه اشتراک ماهانه']
      },
      {
        name: 'پکیج سفارش‌گیری + پنل آشپزخانه',
        tag: 'پرفروش‌ترین',
        featured: true,
        price: 4200000,
        monthlyPrice: 0,
        desc: 'ثبت سفارش سر میز، ارسال به آشپزخانه و پرداخت آنلاین',
        items: ['تمام امکانات پکیج پایه', 'پنل لحظه‌ای آشپزخانه و صندوق', 'درگاه پرداخت ایرانی و چاپ فیش']
      },
      {
        name: 'پکیج + ایجنت هوشمند سفارش‌گیر و انبار کافه',
        tag: 'هوشمند + اشتراک ماهانه',
        isAi: true,
        price: 5400000,
        monthlyPrice: 350000,
        desc: 'پیشنهاد هوشمند منو به مشتری + ثبت مواد اولیه با عکس فاکتور',
        items: ['تمام امکانات سفارش‌گیری و صندوق', 'ثبت خودکار خرید مواد اولیه با عکس فاکتور', 'اشتراک ماهانه ۳۵۰,۰۰۰ تومان سرویس AI']
      }
    ]
  },
  {
    id: 'wp-pro-plugins',
    title: 'افزونه جامع حمل‌ونقل، پیامک و فاکتور ووکامرس',
    subtitle: 'افزونه حرفه‌ای وردپرس برای محاسبه دقیق پست و تیپاکس، پیامک سفارش و فاکتور شمسی',
    description:
      'مجموعه افزونه‌های بهینه و سبک وردپرس و ووکامرس بدون کند کردن سایت. شامل محاسبه خودکار نرخ پست پیشتاز و تیپاکس، ارسال پیامک وضعیت سفارش و چاپ فاکتور رسمی شمسی.',
    features: [
      'سازگار با آخرین نسخه وردپرس و ووکامرس (HPOS)',
      'محاسبه نرخ پست، تیپاکس و پیک بر اساس شهر و وزن',
      'اتصال به تمام سامانه‌های پیامکی ایران',
      'فاکتور PDF فارسی با تقویم شمسی و بارکد پستی'
    ],
    category: 'wordpress',
    categoryLabel: 'افزونه وردپرس',
    price: 890000,
    oldPrice: 1200000,
    badge: 'افزونه وردپرس',
    rating: '4.8',
    sales: 215,
    tech: ['WordPress', 'WooCommerce', 'PHP 8.2+'],
    iconKey: 'box',
    previewCode: 'wp-iran-shipping.php',
    plans: [
      {
        name: 'لایسنس تک‌سایت وردپرس',
        tag: 'پایه',
        price: 890000,
        monthlyPrice: 0,
        desc: 'نصب و فعال‌سازی روی یک فروشگاه وردپرسی',
        items: ['فایل ZIP آماده نصب در پیشخوان وردپرس', '۶ ماه آپدیت رایگان و پشتیبانی', 'بدون هزینه ماهانه']
      },
      {
        name: 'لایسنس نامحدود آژانس‌ها (۵+ سایت)',
        tag: 'پرفروش‌ترین',
        featured: true,
        price: 1950000,
        monthlyPrice: 0,
        desc: 'مناسب طراحان سایت وردپرسی برای پروژه‌های مشتریان',
        items: ['نصب نامحدود روی سایت‌های مشتریان', 'دسترسی به تمام آپدیت‌های آینده', 'پشتیبانی اولویت‌دار']
      },
      {
        name: 'افزونه + ماژول تولید توضیحات سئو AI',
        tag: 'هوشمند + اشتراک ماهانه',
        isAi: true,
        price: 2450000,
        monthlyPrice: 250000,
        desc: 'تولید خودکار توضیحات محصول ووکامرس و متاتگ سئو',
        items: ['لایسنس نامحدود افزونه', 'تولید خودکار متن محصول در ویرایشگر ووکامرس', 'اشتراک ماهانه ۲۵۰,۰۰۰ تومان سرویس AI']
      }
    ]
  },
  {
    id: 'inventory-pro-module',
    title: 'سیستم انبارداری و مدیریت تنوع رنگ و سایز',
    subtitle: 'کنترل لحظه‌ای موجودی انبار، بارکد، خروجی اکسل و هشدار اتمام کالا',
    description:
      'مدیریت دقیق موجودی برای کالاهای دارای تنوع. از فروش کالای ناموجود جلوگیری می‌کند و گزارش‌های دقیق ورودی و خروجی انبار را در اختیار شما می‌گذارد.',
    features: [
      'دفتر کل انبار (Stock Ledger) با ثبت تاریخچه',
      'کسر اتمیک موجودی هنگام ثبت سفارش موفق',
      'ورود و خروج گروهی اطلاعات با فایل اکسل',
      'هشدار خودکار هنگام رسیدن موجودی به حداقل'
    ],
    category: 'admin',
    categoryLabel: 'پنل مدیریت',
    price: 1950000,
    oldPrice: 2500000,
    badge: 'سازمانی',
    rating: '4.9',
    sales: 51,
    tech: ['Laravel', 'Excel Export', 'Stock Ledger'],
    iconKey: 'box',
    previewCode: 'StockLedger.php',
    plans: [
      {
        name: 'ماژول انبارداری تک‌انبار',
        tag: 'پایه',
        price: 1950000,
        monthlyPrice: 0,
        desc: 'مدیریت موجودی، بارکد و تنوع رنگ و سایز',
        items: ['دفتر کل انبار (Stock Ledger)', 'کسر خودکار موجودی در سفارش', 'گزارش اکسل موجودی']
      },
      {
        name: 'پکیج چندانباره + هشدار موجودی',
        tag: 'پرفروش‌ترین',
        featured: true,
        price: 2900000,
        monthlyPrice: 0,
        desc: 'پشتیبانی از چندین انبار و انتقال کالا بین شعب',
        items: ['تمام امکانات پکیج پایه', 'تعریف نامحدود انبار و شعبه', 'هشدار پیامکی و پنلی اتمام کالا']
      },
      {
        name: 'پکیج + پیش‌بینی تقاضا با هوش مصنوعی',
        tag: 'هوش مصنوعی',
        isAi: true,
        price: 3800000,
        monthlyPrice: 390000,
        desc: 'پیش‌بینی زمان اتمام موجودی و پیشنهاد شارژ انبار',
        items: ['تمام امکانات چندانباره', 'تحلیل هوشمند روند فروش و موجودی', 'اشتراک ماهانه ۳۹۰,۰۰۰ تومان سرویس AI']
      }
    ]
  }
];

function getIconSvg(key) {
  return ICONS[key] || ICONS.box;
}

function getProductUrl(product) {
  return `product.html?id=${encodeURIComponent(product.id)}`;
}

function formatPrice(num) {
  return new Intl.NumberFormat('fa-IR').format(num) + ' تومان';
}

// Render clean architectural wireframe preview for product cards (no emojis/gradients)
function renderProductCard(product) {
  const url = getProductUrl(product);
  const stats = getProductRatingStats(product.id);
  return `
  <article class="group rounded-2xl bg-white border border-zinc-200 hover:border-zinc-400 transition-all duration-200 flex flex-col overflow-hidden">
    <!-- Clean Wireframe Preview Surface -->
    <a href="${url}" class="block bg-zinc-50 border-b border-zinc-200 p-5">
      <div class="flex items-center justify-between mb-4">
        <span class="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-white border border-zinc-200 text-zinc-700">
          ${product.categoryLabel}
        </span>
        <span class="text-[11px] font-mono text-zinc-400">${product.previewCode}</span>
      </div>
      <!-- Mini UI Mockup Frame -->
      <div class="rounded-xl bg-white border border-zinc-200 p-3.5 shadow-2xs group-hover:shadow-sm transition">
        <div class="flex items-center justify-between border-b border-zinc-100 pb-2.5 mb-2.5">
          <div class="flex items-center gap-2 text-zinc-900">
            <span class="p-1.5 rounded-lg bg-zinc-100 text-zinc-700">${getIconSvg(product.iconKey)}</span>
            <span class="text-xs font-semibold text-zinc-800">${product.badge}</span>
          </div>
          <span class="text-[11px] font-medium text-zinc-700">★ ${stats.averageFa} <span class="text-zinc-400">(${stats.countFa})</span></span>
        </div>
        <div class="space-y-1.5">
          <div class="h-2 w-3/4 rounded bg-zinc-100"></div>
          <div class="h-2 w-1/2 rounded bg-zinc-100"></div>
        </div>
      </div>
    </a>

    <!-- Card Body -->
    <div class="p-5 flex-1 flex flex-col">
      <h3 class="font-bold text-base text-zinc-950 group-hover:text-blue-600 transition leading-snug">
        <a href="${url}">${product.title}</a>
      </h3>
      <p class="text-xs text-zinc-500 mt-2 leading-relaxed line-clamp-2 min-h-[2.5rem]">
        ${product.subtitle}
      </p>

      <div class="flex flex-wrap gap-1.5 mt-4">
        ${product.tech.map(t => `<span class="px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600 text-[11px] font-medium">${t}</span>`).join('')}
      </div>

      <div class="mt-auto pt-4 mt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span class="text-[11px] text-zinc-400 block">شروع قیمت از</span>
          <span class="text-sm font-bold text-zinc-950">${formatPrice(product.price)}</span>
        </div>
        <a href="${url}" class="w-full sm:w-auto text-center px-4 py-2.5 sm:py-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-medium transition">
          مشاهده پکیج‌ها
        </a>
      </div>
    </div>
  </article>
  `;
}

// Cart, Discount, Verified Purchases & 5-Star Ratings State (localStorage)
const CART_KEY = 'script_market_cart_v1';
const DISCOUNT_KEY = 'script_market_discount_v1';
const PURCHASED_KEY = 'script_market_purchased_v1';
const RATINGS_KEY = 'script_market_ratings_v1';

const DEFAULT_REVIEWS = {
  'shoes-shop-pro': [
    { author: 'محمدجواد کریمی', stars: 5, date: 'دی ۱۴۰۵', comment: 'ثبت بارنامه با عکس توسط ایجنت هوش مصنوعی و انبارداری اتمیک فوق‌العاده دقیق کار می‌کند.' },
    { author: 'امیرحسین رضایی', stars: 5, date: 'آذر ۱۴۰۵', comment: 'ساختار ماژولارش روی لاراول ۱۳ خیلی تمیز نوشته شده؛ تیم ما سریع ماژول جدید اضافه کرد.' },
    { author: 'نگار محمدی', stars: 5, date: 'آذر ۱۴۰۵', comment: '۱۰ ویدیوی ۱ دقیقه‌ای، چت داخلی پرسنل و تسک کانبان باعث شد پروژه را سریع تحویل دهیم.' },
    { author: 'سهیل مرادی', stars: 4, date: 'آبان ۱۴۰۵', comment: 'پنل فیلامنت ۵ خیلی روان است؛ کاش قالب‌های ایمیل بیشتری هم در پکیج پایه بود.' }
  ],
  'cafe-qr-menu': [
    { author: 'کافه لمیز (شعبه غرب)', stars: 5, date: 'دی ۱۴۰۵', comment: 'اسکن QR سر میز و ارسال مستقیم سفارش به آشپزخانه سرعت سرویس‌دهی ما را دو برابر کرد.' },
    { author: 'رستوران نارنج', stars: 5, date: 'آذر ۱۴۰۵', comment: 'ثبت مواد اولیه با عکس فاکتور و مدیریت موجودی روزانه خیلی کاربردی است.' }
  ],
  'wp-pro-plugins': [
    { author: 'رضا شریفی', stars: 5, date: 'دی ۱۴۰۵', comment: 'محاسبه دقیق نرخ پست و تیپاکس بدون کوچک‌ترین کندی در ووکامرس.' },
    { author: 'مریم کاظمی', stars: 4, date: 'آذر ۱۴۰۵', comment: 'فاکتور PDF شمسی و پیامک وضعیت سفارش دقیقاً همان چیزی بود که نیاز داشتیم.' }
  ]
};

function getPurchasedIds() {
  try {
    return JSON.parse(localStorage.getItem(PURCHASED_KEY)) || [];
  } catch {
    return [];
  }
}

function hasPurchasedProduct(productId) {
  return getPurchasedIds().includes(productId);
}

function markProductsPurchased(productIds) {
  const current = new Set(getPurchasedIds());
  productIds.forEach(id => current.add(id));
  localStorage.setItem(PURCHASED_KEY, JSON.stringify([...current]));
}

function getAllRatingsMap() {
  try {
    const saved = JSON.parse(localStorage.getItem(RATINGS_KEY));
    if (saved && typeof saved === 'object') return saved;
  } catch {}
  return {};
}

function getProductReviews(productId) {
  const map = getAllRatingsMap();
  if (Array.isArray(map[productId]) && map[productId].length > 0) {
    return map[productId];
  }
  if (DEFAULT_REVIEWS[productId]) {
    return DEFAULT_REVIEWS[productId];
  }
  const prod = PRODUCTS.find(p => p.id === productId);
  const baseStars = prod && Number(prod.rating) >= 4.8 ? 5 : 4;
  return [
    { author: 'خریدار تاییدشده', stars: 5, date: 'دی ۱۴۰۵', comment: 'کدنویسی تمیز، نصب سریع و پشتیبانی پاسخگو.' },
    { author: 'کاربر سیستم', stars: baseStars, date: 'آذر ۱۴۰۵', comment: 'کاملاً مطابق توضیحات و مستندات بود.' }
  ];
}

function getProductRatingStats(productId) {
  const reviews = getProductReviews(productId);
  const count = reviews.length;
  const sum = reviews.reduce((acc, r) => acc + Number(r.stars || 0), 0);
  const rawAverage = count > 0 ? sum / count : 0;
  const rounded = rawAverage.toFixed(1);
  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach(r => {
    const s = Math.min(5, Math.max(1, Math.round(Number(r.stars) || 5)));
    distribution[s] += 1;
  });
  return {
    rawAverage,
    average: rounded,
    averageFa: rounded.replace('.', '٫'),
    count,
    countFa: new Intl.NumberFormat('fa-IR').format(count),
    distribution,
    reviews
  };
}

function submitProductRating(productId, stars, authorName, comment) {
  if (!hasPurchasedProduct(productId)) {
    showToast('فقط کاربرانی که این محصول را خریده‌اند می‌توانند امتیاز ثبت کنند', 'error');
    return false;
  }
  const validStars = Math.min(5, Math.max(1, Number(stars)));
  if (!validStars) {
    showToast('لطفاً تعداد ستاره را انتخاب کنید', 'error');
    return false;
  }
  const map = getAllRatingsMap();
  const existing = getProductReviews(productId);
  const newReview = {
    author: authorName.trim() || 'خریدار تاییدشده',
    stars: validStars,
    date: 'هم‌اکنون',
    comment: comment.trim() || 'امتیاز ثبت‌شده توسط خریدار.'
  };
  map[productId] = [newReview, ...existing];
  localStorage.setItem(RATINGS_KEY, JSON.stringify(map));
  showToast('امتیاز ۵ ستاره شما ثبت و میانگین به‌روزرسانی شد');
  return true;
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCartUI();
}

function getDiscountRate() {
  return Number(localStorage.getItem(DISCOUNT_KEY) || 0);
}

function applyDiscountCode() {
  const input = document.getElementById('cart-coupon-input');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (code === 'OFF20') {
    localStorage.setItem(DISCOUNT_KEY, '0.2');
    renderCartUI();
    showToast('کد تخفیف ۲۰٪ با موفقیت اعمال شد');
  } else if (code === '') {
    localStorage.removeItem(DISCOUNT_KEY);
    renderCartUI();
  } else {
    showToast('کد تخفیف نامعتبر است (کد نمونه: OFF20)', 'error');
  }
}

function clearDiscountCode() {
  localStorage.removeItem(DISCOUNT_KEY);
  const input = document.getElementById('cart-coupon-input');
  if (input) input.value = '';
  renderCartUI();
}

function addToCart(productId, customPrice = null, customTitle = null, monthlyPrice = 0) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const itemKey = customTitle ? `${productId}__${customTitle}` : productId;
  const existing = cart.find(i => i.key === itemKey);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key: itemKey,
      id: product.id,
      title: customTitle || product.title,
      price: customPrice ?? product.price,
      monthlyPrice: monthlyPrice || 0,
      iconKey: product.iconKey,
      qty: 1
    });
  }

  saveCart(cart);
  openCartDrawer();
  showToast('محصول به سبد خرید اضافه شد');
}

function updateCartQtyByIndex(idx, delta) {
  const cart = getCart();
  const item = cart[idx];
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart(cart);
}

function removeFromCartByIndex(idx) {
  const cart = getCart();
  cart.splice(idx, 1);
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(DISCOUNT_KEY);
  saveCart([]);
  showToast('سبد خرید خالی شد');
}

function lockBodyScroll(lock) {
  document.body.classList.toggle('overflow-hidden', lock);
}

function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (!drawer || !backdrop) return;
  lockBodyScroll(true);
  backdrop.classList.remove('hidden');
  setTimeout(() => {
    backdrop.classList.remove('opacity-0');
    drawer.classList.remove('-translate-x-full');
  }, 10);
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (!drawer || !backdrop) return;
  backdrop.classList.add('opacity-0');
  drawer.classList.add('-translate-x-full');
  setTimeout(() => {
    backdrop.classList.add('hidden');
    lockBodyScroll(false);
  }, 300);
}

function renderCartUI() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const monthlyTotal = cart.reduce((sum, item) => sum + (item.monthlyPrice || 0) * item.qty, 0);
  const discountRate = getDiscountRate();
  const discountAmount = Math.round(subtotal * discountRate);
  const total = Math.max(0, subtotal - discountAmount);

  document.querySelectorAll('[data-cart-count]').forEach(el => {
    el.textContent = new Intl.NumberFormat('fa-IR').format(count);
    el.classList.toggle('hidden', count === 0);
  });

  const itemsContainer = document.getElementById('cart-items-container');
  const totalEl = document.getElementById('cart-total-price');
  const discountRow = document.getElementById('cart-discount-row');
  const discountEl = document.getElementById('cart-discount-amount');
  const monthlyRow = document.getElementById('cart-monthly-row');
  const monthlyEl = document.getElementById('cart-monthly-amount');
  const emptyEl = document.getElementById('cart-empty-state');
  const clearBtn = document.getElementById('cart-clear-btn');
  const checkoutBtn = document.getElementById('cart-checkout-btn');

  if (!itemsContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = '';
    emptyEl?.classList.remove('hidden');
    clearBtn?.classList.add('hidden');
    checkoutBtn?.setAttribute('disabled', 'true');
    checkoutBtn?.classList.add('opacity-50', 'cursor-not-allowed');
  } else {
    emptyEl?.classList.add('hidden');
    clearBtn?.classList.remove('hidden');
    checkoutBtn?.removeAttribute('disabled');
    checkoutBtn?.classList.remove('opacity-50', 'cursor-not-allowed');

    itemsContainer.innerHTML = cart
      .map(
        (item, idx) => `
      <div class="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
        <div class="w-10 h-10 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-zinc-700 shrink-0">
          ${getIconSvg(item.iconKey)}
        </div>
        <div class="flex-1 min-w-0">
          <h4 class="text-sm font-semibold text-zinc-900 truncate">${item.title}</h4>
          <p class="text-xs text-zinc-700 font-medium mt-1">${formatPrice(item.price)}</p>
          ${
            item.monthlyPrice > 0
              ? `<p class="text-[11px] text-blue-600 font-medium mt-0.5">+ اشتراک ماهانه هوش مصنوعی: ${formatPrice(item.monthlyPrice)} / ماه</p>`
              : ''
          }
          <div class="flex items-center justify-between mt-3">
            <div class="inline-flex items-center gap-2 bg-white border border-zinc-200 rounded-lg px-2 py-0.5">
              <button onclick="updateCartQtyByIndex(${idx}, 1)" aria-label="افزایش تعداد" class="text-zinc-600 hover:text-zinc-950 text-sm px-1">+</button>
              <span class="text-xs font-bold text-zinc-900 px-1">${new Intl.NumberFormat('fa-IR').format(item.qty)}</span>
              <button onclick="updateCartQtyByIndex(${idx}, -1)" aria-label="کاهش تعداد" class="text-zinc-600 hover:text-zinc-950 text-sm px-1">-</button>
            </div>
            <button onclick="removeFromCartByIndex(${idx})" class="text-xs text-rose-600 hover:text-rose-700 transition">حذف</button>
          </div>
        </div>
      </div>
    `
      )
      .join('');
  }

  if (discountRow && discountEl) {
    if (discountAmount > 0 && cart.length > 0) {
      discountRow.classList.remove('hidden');
      discountEl.textContent = '-' + formatPrice(discountAmount);
    } else {
      discountRow.classList.add('hidden');
    }
  }

  if (monthlyRow && monthlyEl) {
    if (monthlyTotal > 0 && cart.length > 0) {
      monthlyRow.classList.remove('hidden');
      monthlyEl.textContent = formatPrice(monthlyTotal) + ' / ماه';
    } else {
      monthlyRow.classList.add('hidden');
    }
  }

  if (totalEl) {
    totalEl.textContent = formatPrice(total);
  }
}

function toggleMobileMenu(forceState = null) {
  const menu = document.getElementById('mobile-menu');
  if (!menu) return;
  const shouldOpen = forceState !== null ? forceState : menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !shouldOpen);
  lockBodyScroll(shouldOpen);
}

function showToast(message, type = 'success') {
  const existing = document.getElementById('toast-banner');
  if (existing) existing.remove();

  const colorClass =
    type === 'error'
      ? 'bg-rose-600 text-white'
      : 'bg-zinc-950 text-white';

  const toast = document.createElement('div');
  toast.id = 'toast-banner';
  toast.className = `fixed bottom-6 right-6 z-50 flex items-center gap-2.5 ${colorClass} px-4 py-3 rounded-xl shadow-lg text-xs font-medium transition-all duration-300 translate-y-4 opacity-0`;
  toast.innerHTML = `<span>${message}</span>`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

function handleCheckoutDemo() {
  const cart = getCart();
  if (cart.length === 0) return;
  const purchasedIds = cart.map(item => item.id);
  markProductsPurchased(purchasedIds);
  saveCart([]);
  closeCartDrawer();
  showToast('خرید آزمایشی تکمیل شد! اکنون می‌توانید به محصولات خریداری‌شده امتیاز ۵ ستاره بدهید.');
  if (typeof renderRatingSection === 'function') {
    renderRatingSection();
  }
  if (typeof initProductPage === 'function') {
    initProductPage();
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeCartDrawer();
    toggleMobileMenu(false);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  renderCartUI();
});
