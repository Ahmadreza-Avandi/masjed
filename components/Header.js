'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown } from 'lucide-react'
import { FaInstagram, FaTelegram, FaWhatsapp } from 'react-icons/fa'
import { getCurrentPersianDate } from '@/lib/persian-date'
import { getPrayerTimesString } from '@/lib/prayer-times'

const menuItems = [
  { title: 'خانه', href: '/' },
  {
    title: 'معرفی مسجد',
    href: '/about',
    submenu: [
      { title: 'تاریخچه', href: '/about/history' },
      { title: 'امام جماعت', href: '/about/imam' },
      { title: 'هیئت امناء', href: '/about/trustees' },
      { title: 'خادمین', href: '/about/servants' },
      { title: 'افتخارات', href: '/about/honors' },
      { title: 'معماری', href: '/about/architecture' },
    ],
  },
  {
    title: 'برنامه‌ها',
    href: '/programs',
    submenu: [
      { title: 'روزانه', href: '/programs/daily' },
      { title: 'هفتگی', href: '/programs/weekly' },
      { title: 'مناسبت‌ها', href: '/programs/occasions' },
      { title: 'قرآنی', href: '/programs/quran' },
      { title: 'آموزشی', href: '/programs/education' },
      { title: 'فرهنگی', href: '/programs/cultural' },
    ],
  },
  {
    title: 'اخبار',
    href: '/news',
    submenu: [
      { title: 'اخبار', href: '/news' },
      { title: 'اطلاعیه‌ها', href: '/news/announcements' },
      { title: 'گزارش‌ها', href: '/news/reports' },
      { title: 'رویدادها', href: '/news/events' },
      { title: 'مناسبت‌ها', href: '/news/occasions' },
    ],
  },
  {
    title: 'آموزش',
    href: '/education',
    submenu: [
      { title: 'احکام', href: '/education/rulings' },
      { title: 'قرآن', href: '/education/quran' },
      { title: 'سخنرانی‌ها', href: '/education/speeches' },
      { title: 'مقالات', href: '/education/articles' },
      { title: 'فایل‌ها', href: '/education/files' },
      { title: 'پاسخ شرعی', href: '/education/qa' },
      { title: 'بانوان', href: '/education/women' },
      { title: 'کودکان', href: '/education/children' },
    ],
  },
  {
    title: 'رسانه',
    href: '/media',
    submenu: [
      { title: 'تصاویر', href: '/media/gallery' },
      { title: 'ویدئوها', href: '/media/videos' },
      { title: 'پادکست‌ها', href: '/media/podcasts' },
      { title: 'پخش زنده', href: '/media/live' },
    ],
  },
  {
    title: 'مشارکت',
    href: '/participation',
    submenu: [
      { title: 'ثبت‌نام', href: '/participation/register' },
      { title: 'عضویت', href: '/participation/membership' },
      { title: 'نذورات', href: '/participation/vows' },
      { title: 'همکاری', href: '/participation/volunteer' },
      { title: 'پیشنهادات', href: '/participation/suggestions' },
    ],
  },
  {
    title: 'خیریه',
    href: '/charity',
    submenu: [
      { title: 'کمک‌ها', href: '/charity/donations' },
      { title: 'پروژه‌ها', href: '/charity/projects' },
      { title: 'وقف', href: '/charity/endowments' },
    ],
  },
  {
    title: 'ارتباط',
    href: '/contact',
    submenu: [
      { title: 'فرم تماس', href: '/contact' },
      { title: 'آدرس', href: '/contact/address' },
      { title: 'تماس', href: '/contact/phone' },
      { title: 'پیام امام', href: '/contact/message' },
      { title: 'اجتماعی', href: '/contact/social' },
    ],
  },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentDate, setCurrentDate] = useState('')
  const [prayerTimes, setPrayerTimes] = useState('')
  const [openSubmenu, setOpenSubmenu] = useState(null)

  useEffect(() => {
    setCurrentDate(getCurrentPersianDate())
    setPrayerTimes(getPrayerTimesString())
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 text-sm">
          {/* Logo and Mosque Name */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary font-bold text-lg">
                م
              </div>
              <span className="font-bold text-base md:text-lg whitespace-nowrap">مسجد جامع میناب</span>
            </Link>
          </div>

          {/* Date and Prayer Times - Hidden on mobile */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="opacity-90">{currentDate}</span>
            </div>
            <div className="border-r border-white/30 h-4"></div>
            <div className="text-xs opacity-90">{prayerTimes}</div>
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition"
              aria-label="Instagram"
            >
              <FaInstagram className="w-5 h-5" />
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition"
              aria-label="Telegram"
            >
              <FaTelegram className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition"
              aria-label="WhatsApp"
            >
              <FaWhatsapp className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-1 flex-1">
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  className="relative group"
                  onMouseEnter={() => item.submenu && setOpenSubmenu(index)}
                  onMouseLeave={() => setOpenSubmenu(null)}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 px-3 py-2 text-foreground hover:text-primary hover:bg-secondary/50 rounded-md transition font-medium"
                  >
                    {item.title}
                    {item.submenu && <ChevronDown className="w-4 h-4" />}
                  </Link>

                  {/* Dropdown Menu */}
                  {item.submenu && openSubmenu === index && (
                    <div className="absolute top-full right-0 mt-1 w-48 bg-white border border-border rounded-lg shadow-lg py-2 z-50">
                      {item.submenu.map((subitem, subindex) => (
                        <Link
                          key={subindex}
                          href={subitem.href}
                          className="block px-4 py-2 text-sm text-foreground hover:bg-secondary hover:text-primary transition"
                        >
                          {subitem.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:text-primary transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 space-y-2">
              {/* Date and Prayer Times on mobile */}
              <div className="bg-secondary/30 p-3 rounded-lg mb-3 space-y-2">
                <div className="text-sm font-medium">{currentDate}</div>
                <div className="text-xs opacity-75">{prayerTimes}</div>
              </div>

              {menuItems.map((item, index) => (
                <div key={index}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition font-medium"
                    onClick={() => !item.submenu && setMobileMenuOpen(false)}
                  >
                    {item.title}
                    {item.submenu && <ChevronDown className="w-4 h-4" />}
                  </Link>
                  {item.submenu && (
                    <div className="pr-4 space-y-1 mt-1">
                      {item.submenu.map((subitem, subindex) => (
                        <Link
                          key={subindex}
                          href={subitem.href}
                          className="block px-4 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-secondary/50 rounded-md transition"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {subitem.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
