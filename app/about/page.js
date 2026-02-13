import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { BookOpen, Users, Award, Building } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[300px] bg-gradient-to-br from-primary to-primary/80">
          <div className="absolute inset-0 opacity-10">
            <img
              src="https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1920&q=80"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">معرفی مسجد جامع میناب</h1>
              <p className="text-lg opacity-90">بیش از یک قرن در خدمت مسلمانان</p>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                  مسجد جامع میناب یکی از کهن‌ترین و با عظمت‌ترین مساجد استان هرمزگان است که با بیش از یک قرن
                  سابقه درخشان، همواره در خدمت ترویج فرهنگ اسلامی و معارف قرآنی بوده است. این مسجد نه تنها یک
                  مکان عبادی است، بلکه مرکزی برای آموزش، فرهنگ و تعامل اجتماعی مسلمانان منطقه محسوب می‌شود.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                  با توجه به اهمیت نقش مساجد در جامعه اسلامی، مسجد جامع میناب با ارائه برنامه‌های متنوع روزانه،
                  هفتگی و مناسبتی، تلاش می‌کند تا نیازهای معنوی، آموزشی و اجتماعی مؤمنین را برآورده سازد.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Links Grid */}
        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/about/history"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">تاریخچه مسجد</h3>
                <p className="text-muted-foreground">تاریخچه و سوابق مسجد جامع میناب</p>
              </Link>

              <Link
                href="/about/imam"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">امام جماعت</h3>
                <p className="text-muted-foreground">معرفی امام محترم مسجد جامع</p>
              </Link>

              <Link
                href="/about/trustees"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">هیئت امناء</h3>
                <p className="text-muted-foreground">اعضای محترم هیئت امناء مسجد</p>
              </Link>

              <Link
                href="/about/servants"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">خادمین مسجد</h3>
                <p className="text-muted-foreground">معرفی خادمین و پرسنل مسجد</p>
              </Link>

              <Link
                href="/about/honors"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">افتخارات و فعالیت‌ها</h3>
                <p className="text-muted-foreground">دستاوردها و افتخارات مسجد</p>
              </Link>

              <Link
                href="/about/architecture"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">معماری و ویژگی‌ها</h3>
                <p className="text-muted-foreground">معماری و امکانات مسجد</p>
              </Link>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-4">چشم‌انداز</h2>
                <p className="leading-relaxed opacity-90">
                  تبدیل شدن به پیشگام‌ترین مرکز مذهبی، فرهنگی و آموزشی استان هرمزگان با تمرکز بر ترویج
                  فرهنگ قرآنی، پرورش نسل جوان و ایجاد جامعه‌ای متعهد به ارزش‌های اسلامی.
                </p>
              </div>

              <div className="bg-secondary rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-4">ماموریت</h2>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>ترویج و آموزش معارف قرآنی و اسلامی</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>برگزاری برنامه‌های فرهنگی و اجتماعی</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>پاسخگویی به نیازهای معنوی جامعه</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>حمایت از خانواده‌ها و نیازمندان</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
