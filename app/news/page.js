import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { newsData } from '@/lib/dummy-data'
import Link from 'next/link'

export default function NewsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">اخبار و اطلاعیه‌ها</h1>
            <p className="text-lg opacity-90">جدیدترین اخبار، اطلاعیه‌ها و رویدادهای مسجد</p>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-3">
              {['همه', 'اخبار', 'اطلاعیه', 'گزارش', 'رویداد', 'مناسبت'].map((cat) => (
                <button
                  key={cat}
                  className="px-6 py-2 bg-white hover:bg-primary hover:text-white rounded-full font-medium transition shadow-sm"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* News Grid */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newsData.map((news) => (
                <Link
                  key={news.id}
                  href={`/news/${news.id}`}
                  className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm">
                      {news.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-muted-foreground mb-2">{news.date}</div>
                    <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition">
                      {news.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-3">{news.summary}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-12">
              <button className="px-4 py-2 bg-primary text-white rounded-lg">۱</button>
              <button className="px-4 py-2 bg-white border border-border hover:bg-secondary rounded-lg">۲</button>
              <button className="px-4 py-2 bg-white border border-border hover:bg-secondary rounded-lg">۳</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
