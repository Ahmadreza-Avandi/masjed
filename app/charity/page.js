import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Heart, Building, HandHeart } from 'lucide-react'
import Link from 'next/link'

export default function CharityPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">امور خیریه</h1>
            <p className="text-lg opacity-90">کمک‌های مردمی، پروژه‌های عمرانی و وقف</p>
          </div>
        </section>

        {/* Charity Options */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Link
                href="/charity/donations"
                className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-lg p-8 hover:shadow-xl transition"
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-center">کمک‌های مردمی</h3>
                <p className="text-center opacity-90">کمک آنلاین به مسجد و نیازمندان</p>
              </Link>

              <Link
                href="/charity/projects"
                className="bg-white border-2 border-primary text-foreground rounded-lg p-8 hover:shadow-xl transition"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Building className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-center">پروژه‌های عمرانی</h3>
                <p className="text-center text-muted-foreground">مشارکت در توسعه مسجد</p>
              </Link>

              <Link
                href="/charity/endowments"
                className="bg-white border-2 border-primary text-foreground rounded-lg p-8 hover:shadow-xl transition"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HandHeart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-center">وقف و نذورات</h3>
                <p className="text-center text-muted-foreground">امور وقف و نذورات</p>
              </Link>
            </div>
          </div>
        </section>

        {/* Active Projects */}
        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">پروژه‌های در حال اجرا</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                {
                  title: 'تجهیز کتابخانه مسجد',
                  description: 'خرید کتاب‌های دینی و قفسه‌های کتاب',
                  progress: 65,
                  raised: '۲۰،۰۰۰،۰۰۰',
                  goal: '۳۰،۰۰۰،۰۰۰',
                },
                {
                  title: 'توسعه فضای بانوان',
                  description: 'احداث و تجهیز فضای مجزا برای بانوان',
                  progress: 40,
                  raised: '۱۵،۰۰۰،۰۰۰',
                  goal: '۴۰،۰۰۰،۰۰۰',
                },
              ].map((project, idx) => (
                <div key={idx} className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>جمع‌آوری شده: {project.raised} تومان</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-primary h-3 rounded-full transition-all"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      هدف: {project.goal} تومان
                    </div>
                  </div>
                  <button className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-lg font-medium transition">
                    کمک کنید
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bank Info */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">شماره حساب مسجد</h2>
              <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-lg p-8">
                <div className="space-y-4">
                  <div>
                    <div className="text-sm opacity-90 mb-1">نام بانک:</div>
                    <div className="text-xl font-bold">بانک ملی ایران</div>
                  </div>
                  <div>
                    <div className="text-sm opacity-90 mb-1">شماره حساب:</div>
                    <div className="text-2xl font-bold tracking-wider" dir="ltr">1234-5678-9012-3456</div>
                  </div>
                  <div>
                    <div className="text-sm opacity-90 mb-1">شماره کارت:</div>
                    <div className="text-2xl font-bold tracking-wider" dir="ltr">6037-9971-1234-5678</div>
                  </div>
                  <div>
                    <div className="text-sm opacity-90 mb-1">به نام:</div>
                    <div className="text-xl font-bold">مسجد جامع میناب</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
