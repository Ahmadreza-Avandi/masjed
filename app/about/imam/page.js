import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ImamPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold mb-6">امام جماعت مسجد جامع میناب</h1>
              <div className="w-20 h-1 bg-primary mb-8"></div>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="md:col-span-1">
                  <div className="bg-secondary rounded-lg p-2">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                      alt="امام جماعت"
                      className="w-full rounded-lg"
                    />
                  </div>
                </div>

                <div className="md:col-span-2 space-y-4">
                  <h2 className="text-2xl font-bold">حجت‌الاسلام والمسلمین حاج شیخ محمد حسینی</h2>
                  <div className="space-y-2 text-muted-foreground">
                    <p><span className="font-semibold text-foreground">سمت:</span> امام جماعت مسجد جامع میناب</p>
                    <p><span className="font-semibold text-foreground">سابقه:</span> بیش از ۱۵ سال در امامت جماعت</p>
                    <p><span className="font-semibold text-foreground">تحصیلات:</span> سطح ۴ حوزه علمیه قم</p>
                    <p><span className="font-semibold text-foreground">تخصص:</span> فقه و اصول، تفسیر قرآن کریم</p>
                  </div>
                </div>
              </div>

              <div className="prose prose-lg max-w-none space-y-6">
                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">بیوگرافی</h2>
                <p className="text-muted-foreground leading-relaxed">
                  حجت‌الاسلام والمسلمین حاج شیخ محمد حسینی در سال ۱۳۴۵ در شهرستان میناب متولد شد و پس از
                  اتمام تحصیلات ابتدایی و متوسطه، جهت ادامه تحصیلات حوزوی به قم مشرف شد. ایشان پس از طی دوره‌های
                  مقدماتی و سطوح عالی حوزه علمیه، در سال ۱۳۸۵ به مسجد جامع میناب بازگشت و مسئولیت امامت جماعت
                  را برعهده گرفت.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">فعالیت‌های علمی و فرهنگی</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>تدریس دروس خارج فقه و اصول در مسجد جامع</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>برگزاری جلسات تفسیر قرآن هفتگی</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>پاسخگویی به سؤالات شرعی مردم</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>همکاری با مراکز علمی و حوزوی استان</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>نویسندگی و تألیف کتب دینی</span>
                  </li>
                </ul>

                <div className="bg-primary/10 rounded-lg p-6 mt-8">
                  <h3 className="text-xl font-bold mb-4">پیام امام جماعت</h3>
                  <p className="text-muted-foreground leading-relaxed italic">
                    «بسم الله الرحمن الرحیم. مسجد جامع میناب همواره در تلاش است تا با ارائه برنامه‌های متنوع دینی،
                    فرهنگی و اجتماعی، بستری مناسب برای رشد معنوی و علمی مؤمنین فراهم آورد. امید است با همت و
                    همراهی همه شما عزیزان، بتوانیم نسل جوانی متعهد و آگاه پرورش دهیم.»
                  </p>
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
