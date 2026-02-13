import Link from 'next/link'
import { FaInstagram, FaTelegram, FaWhatsapp, FaPhone, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa'

const quickLinks = [
  { title: 'درباره مسجد', href: '/about' },
  { title: 'برنامه‌های هفتگی', href: '/programs/weekly' },
  { title: 'اخبار و اطلاعیه‌ها', href: '/news' },
  { title: 'آموزش قرآن', href: '/education/quran' },
  { title: 'پخش زنده', href: '/media/live' },
  { title: 'ثبت‌نام در فعالیت‌ها', href: '/participation/register' },
  { title: 'کمک مالی', href: '/charity/donations' },
  { title: 'تماس با ما', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-white/20 pb-2">درباره مسجد جامع میناب</h3>
            <p className="text-sm leading-relaxed opacity-90">
              مسجد جامع میناب یکی از مراکز مهم مذهبی، فرهنگی و اجتماعی شهرستان میناب است که با ارائه برنامه‌های متنوع
              در خدمت مسلمانان منطقه می‌باشد.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="w-4 h-4" />
                <span>میناب، خیابان امام خمینی، جنب میدان شهدا</span>
              </div>
              <div className="flex items-center gap-2">
                <FaPhone className="w-4 h-4" />
                <span>۰۷۶-۳۳۳۳۳۳۳۳</span>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope className="w-4 h-4" />
                <span>info@masjedjamehminab.ir</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-white/20 pb-2">لینک‌های سریع</h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.slice(0, 8).map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="hover:underline hover:opacity-80 transition opacity-90">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-white/20 pb-2">خدمات مسجد</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>• نماز جماعت</li>
              <li>• کلاس‌های آموزش قرآن</li>
              <li>• دروس حوزوی</li>
              <li>• مشاوره دینی</li>
              <li>• برگزاری مراسم مذهبی</li>
              <li>• کتابخانه اسلامی</li>
              <li>• امور خیریه</li>
              <li>• پخش زنده برنامه‌ها</li>
            </ul>
          </div>

          {/* Social Media and Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-white/20 pb-2">شبکه‌های اجتماعی</h3>
            <p className="text-sm mb-4 opacity-90">ما را در شبکه‌های اجتماعی دنبال کنید و از آخرین اخبار و برنامه‌ها باخبر شوید.</p>
            <div className="flex items-center gap-4 mb-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"
                aria-label="Telegram"
              >
                <FaTelegram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="w-5 h-5" />
              </a>
            </div>

            {/* Newsletter Signup */}
            <div>
              <h4 className="text-sm font-semibold mb-2">عضویت در خبرنامه</h4>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="ایمیل شما"
                  className="flex-1 px-3 py-2 rounded-md bg-white/10 border border-white/20 text-sm focus:outline-none focus:ring-2 focus:ring-white/30 placeholder:text-white/50"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-white text-primary rounded-md text-sm font-medium hover:bg-white/90 transition"
                >
                  عضویت
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-90">
            <div>© ۱۴۰۵ مسجد جامع میناب. تمامی حقوق محفوظ است.</div>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:underline">
                حریم خصوصی
              </Link>
              <span>|</span>
              <Link href="/terms" className="hover:underline">
                شرایط استفاده
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
