import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function HistoryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold mb-6">تاریخچه مسجد جامع میناب</h1>
              <div className="w-20 h-1 bg-primary mb-8"></div>

              <div className="prose prose-lg max-w-none space-y-6">
                <img
                  src="https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1200&q=80"
                  alt="مسجد جامع میناب"
                  className="w-full rounded-lg shadow-lg mb-8"
                />

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">آغاز تأسیس</h2>
                <p className="text-muted-foreground leading-relaxed">
                  مسجد جامع میناب در اوایل قرن چهاردهم هجری قمری توسط خیرین و مردم متدین شهرستان میناب
                  بنا نهاده شد. این مسجد از همان ابتدا به عنوان مرکز اصلی برگزاری نماز جمعه و جماعت در منطقه
                  شناخته می‌شد.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">دوره‌های توسعه</h2>
                <p className="text-muted-foreground leading-relaxed">
                  در طول سال‌های گذشته، مسجد جامع میناب چندین مرحله بازسازی و توسعه را پشت سر گذاشته است.
                  آخرین مرحله توسعه در سال ۱۳۹۰ با افزایش ظرفیت و بهسازی فضاهای آموزشی و فرهنگی انجام شد.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">نقش در جامعه</h2>
                <p className="text-muted-foreground leading-relaxed">
                  مسجد جامع میناب همواره نقش محوری در حفظ و ترویج ارزش‌های دینی و فرهنگی جامعه داشته است.
                  این مسجد در طول تاریخ خود، میزبان علما، خطبا و محققان برجسته بوده و بستر مناسبی برای
                  رشد و شکوفایی معارف اسلامی فراهم آورده است.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">امامان گذشته</h2>
                <p className="text-muted-foreground leading-relaxed">
                  در طول تاریخ این مسجد، شخصیت‌های مذهبی و علمای برجسته‌ای مسئولیت امامت جماعت را بر عهده
                  داشته‌اند که هر یک با تلاش‌های خستگی‌ناپذیر خود در رشد معنوی جامعه نقش به‌سزایی ایفا کرده‌اند.
                </p>

                <div className="bg-secondary/30 rounded-lg p-6 mt-8">
                  <h3 className="text-xl font-bold mb-4">نکات مهم تاریخی</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>تأسیس در اوایل قرن ۱۴ هجری قمری</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>بازسازی اساسی در سال ۱۳۹۰ شمسی</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>بزرگ‌ترین مسجد شهرستان میناب</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>ظرفیت بیش از ۲۰۰۰ نمازگزار</span>
                    </li>
                  </ul>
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
