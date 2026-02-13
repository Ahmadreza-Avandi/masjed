'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Users, Heart, MessageSquare } from 'lucide-react'
import Link from 'next/link'

export default function ParticipationPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    program: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('ثبت‌نام شما با موفقیت انجام شد. به زودی با شما تماس خواهیم گرفت.')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">مشارکت در فعالیت‌ها</h1>
            <p className="text-lg opacity-90">ثبت‌نام، عضویت و همکاری با مسجد جامع</p>
          </div>
        </section>

        {/* Options Grid */}
        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Link
                href="/participation/register"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">ثبت‌نام در فعالیت‌ها</h3>
                <p className="text-muted-foreground">ثبت‌نام در برنامه‌های مختلف مسجد</p>
              </Link>

              <Link
                href="/participation/membership"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">عضویت در کانون</h3>
                <p className="text-muted-foreground">عضویت در کانون فرهنگی مسجد</p>
              </Link>

              <Link
                href="/participation/vows"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">ثبت نذورات</h3>
                <p className="text-muted-foreground">ثبت نذورات و نیازهای خود</p>
              </Link>

              <Link
                href="/participation/volunteer"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">همکاری داوطلبانه</h3>
                <p className="text-muted-foreground">همکاری به عنوان داوطلب</p>
              </Link>

              <Link
                href="/participation/suggestions"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">پیشنهادات و انتقادات</h3>
                <p className="text-muted-foreground">پیشنهادات خود را با ما در میان بگذارید</p>
              </Link>
            </div>
          </div>
        </section>

        {/* Registration Form */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">فرم ثبت‌نام</h2>
              <form onSubmit={handleSubmit} className="bg-white border border-border rounded-lg shadow-lg p-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">نام و نام خانوادگی *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="نام و نام خانوادگی خود را وارد کنید"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">شماره تماس *</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">ایمیل</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">برنامه مورد نظر *</label>
                    <select
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      value={formData.program}
                      onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    >
                      <option value="">انتخاب کنید</option>
                      <option value="quran">کلاس‌های قرآن</option>
                      <option value="ahkam">کلاس‌های احکام</option>
                      <option value="itekaf">اعتکاف</option>
                      <option value="volunteer">همکاری داوطلبانه</option>
                      <option value="other">سایر</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">توضیحات</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="توضیحات تکمیلی..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-lg font-bold text-lg transition"
                  >
                    ثبت‌نام
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
