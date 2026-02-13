'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { 
  Calendar, 
  BookOpen, 
  Users, 
  Heart, 
  Play, 
  ArrowLeft, 
  MapPin,
  Phone,
  Clock,
  Video,
  Image as ImageIcon,
  MessageSquare
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { newsData, programsData, sliderData, educationData, galleryData } from '@/lib/dummy-data'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Slider */}
        <section className="relative">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation
            loop
            className="h-[400px] md:h-[500px] lg:h-[600px]"
            dir="rtl"
          >
            {sliderData.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="relative w-full h-full">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent">
                    <div className="container mx-auto px-4 h-full flex items-end pb-12 md:pb-20">
                      <div className="max-w-2xl text-white">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                          {slide.title}
                        </h2>
                        <p className="text-lg md:text-xl mb-6 opacity-90">
                          {slide.description}
                        </p>
                        <Link
                          href={slide.link}
                          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition"
                        >
                          {slide.cta}
                          <ArrowLeft className="w-5 h-5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        {/* Quick Access Buttons */}
        <section className="py-8 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <Link
                href="/media/live"
                className="flex flex-col items-center gap-3 p-6 bg-white hover:bg-primary hover:text-white rounded-lg shadow-sm transition group"
              >
                <Video className="w-8 h-8 text-primary group-hover:text-white" />
                <span className="font-medium text-center">پخش زنده</span>
              </Link>
              <Link
                href="/programs/weekly"
                className="flex flex-col items-center gap-3 p-6 bg-white hover:bg-primary hover:text-white rounded-lg shadow-sm transition group"
              >
                <Calendar className="w-8 h-8 text-primary group-hover:text-white" />
                <span className="font-medium text-center">برنامه هفتگی</span>
              </Link>
              <Link
                href="/participation/register"
                className="flex flex-col items-center gap-3 p-6 bg-white hover:bg-primary hover:text-white rounded-lg shadow-sm transition group"
              >
                <Users className="w-8 h-8 text-primary group-hover:text-white" />
                <span className="font-medium text-center">ثبت‌نام مراسم</span>
              </Link>
              <Link
                href="/charity/donations"
                className="flex flex-col items-center gap-3 p-6 bg-white hover:bg-primary hover:text-white rounded-lg shadow-sm transition group"
              >
                <Heart className="w-8 h-8 text-primary group-hover:text-white" />
                <span className="font-medium text-center">کمک مالی</span>
              </Link>
              <Link
                href="/participation/membership"
                className="flex flex-col items-center gap-3 p-6 bg-white hover:bg-primary hover:text-white rounded-lg shadow-sm transition group"
              >
                <BookOpen className="w-8 h-8 text-primary group-hover:text-white" />
                <span className="font-medium text-center">عضویت</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  درباره مسجد جامع میناب
                </h2>
                <div className="w-20 h-1 bg-primary mb-6"></div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  مسجد جامع میناب با بیش از یک قرن سابقه، یکی از کهن‌ترین و مهم‌ترین مراکز مذهبی، فرهنگی و اجتماعی
                  شهرستان میناب است. این مسجد همواره میزبان برنامه‌های متنوع قرآنی، آموزشی، فرهنگی و مذهبی بوده و
                  در خدمت مسلمانان منطقه فعالیت می‌کند.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  هدف ما ترویج فرهنگ قرآنی، آموزش معارف اسلامی، پرورش نسل جوان بر اساس ارزش‌های دینی و ایجاد فضایی
                  گرم و صمیمی برای تعامل مؤمنین است.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition"
                >
                  بیشتر بخوانید
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </div>
              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800&q=80"
                  alt="مسجد جامع میناب"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                برنامه‌های مسجد
              </h2>
              <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                برنامه‌های روزانه، هفتگی و مناسبتی مسجد جامع میناب
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {programsData.map((program) => (
                <div
                  key={program.id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {program.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <Calendar className="w-4 h-4" />
                    <span>{program.schedule}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition"
              >
                مشاهده همه برنامه‌ها
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Latest News */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                آخرین اخبار و اطلاعیه‌ها
              </h2>
              <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                جدیدترین اخبار، اطلاعیه‌ها و رویدادهای مسجد جامع میناب
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {newsData.map((news) => (
                <Link
                  key={news.id}
                  href={`/news/${news.id}`}
                  className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm">
                      {news.category}
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-sm text-muted-foreground mb-2">{news.date}</div>
                    <h3 className="font-bold mb-2 line-clamp-2 group-hover:text-primary transition">
                      {news.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {news.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link
                href="/news"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition"
              >
                مشاهده همه اخبار
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                آموزش و معارف اسلامی
              </h2>
              <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                کلاس‌های آموزشی، سخنرانی‌ها و منابع آموزشی
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {educationData.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-sm text-primary font-medium mb-2">{item.category}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                  <div className="text-sm text-muted-foreground">
                    مدرس: <span className="font-medium">{item.instructor}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link
                href="/education"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition"
              >
                مشاهده همه دوره‌ها
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Media Gallery */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                گالری تصاویر و رسانه
              </h2>
              <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                تصاویر، ویدئوها و پادکست‌های مسجد جامع میناب
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {galleryData.map((item) => (
                <Link
                  key={item.id}
                  href={`/media/gallery/${item.id}`}
                  className="group relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-lg transition"
                >
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition">
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-white text-sm font-medium">{item.title}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link
                href="/media/gallery"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition"
              >
                مشاهده گالری کامل
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Participation & Charity */}
        <section className="py-16 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                مشارکت در فعالیت‌های مسجد
              </h2>
              <div className="w-20 h-1 bg-white mx-auto mb-4"></div>
              <p className="max-w-2xl mx-auto opacity-90">
                با مشارکت و حمایت خود، ما را در ارائه خدمات بهتر یاری کنید
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Link
                href="/participation/register"
                className="bg-white text-foreground rounded-lg p-6 text-center hover:shadow-xl transition group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">ثبت‌نام در فعالیت‌ها</h3>
                <p className="text-sm text-muted-foreground">
                  در برنامه‌های مختلف مسجد شرکت کنید
                </p>
              </Link>

              <Link
                href="/charity/donations"
                className="bg-white text-foreground rounded-lg p-6 text-center hover:shadow-xl transition group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">کمک‌های مردمی</h3>
                <p className="text-sm text-muted-foreground">
                  در توسعه مسجد سهیم شوید
                </p>
              </Link>

              <Link
                href="/participation/volunteer"
                className="bg-white text-foreground rounded-lg p-6 text-center hover:shadow-xl transition group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition">
                  <MessageSquare className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">همکاری داوطلبانه</h3>
                <p className="text-sm text-muted-foreground">
                  به عنوان داوطلب به ما بپیوندید
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* Map and Contact */}
        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                تماس و آدرس
              </h2>
              <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Map */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.123456789!2d57.0814!3d27.1039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDA2JzE0LjAiTiA1N8KwMDQnNTMuMCJF!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="موقعیت مسجد جامع میناب"
                ></iframe>
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-2">آدرس</h3>
                      <p className="text-muted-foreground">
                        ایران، هرمزگان، میناب، خیابان امام خمینی، جنب میدان شهدا، مسجد جامع میناب
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-2">شماره تماس</h3>
                      <p className="text-muted-foreground" dir="ltr">076-33333333</p>
                      <p className="text-muted-foreground" dir="ltr">0912-3456789</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-2">ساعات کاری</h3>
                      <p className="text-muted-foreground">روزهای هفته: از اذان صبح تا اذان عشا</p>
                      <p className="text-muted-foreground">دفتر مسجد: شنبه تا چهارشنبه، ۸ صبح تا ۱۴</p>
                    </div>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="block text-center bg-primary hover:bg-primary/90 text-white px-6 py-4 rounded-lg font-medium transition"
                >
                  ارسال پیام به مسجد
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
