import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { galleryData } from '@/lib/dummy-data'
import Link from 'next/link'

export default function MediaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">گالری رسانه</h1>
            <p className="text-lg opacity-90">تصاویر، ویدئوها و پادکست‌های مسجد</p>
          </div>
        </section>

        {/* Media Categories */}
        <section className="py-8 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[{ title: 'تصاویر', href: '/media/gallery' }, 
                { title: 'ویدئوها', href: '/media/videos' }, 
                { title: 'پادکست', href: '/media/podcasts' }, 
                { title: 'پخش زنده', href: '/media/live' }].map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="bg-white hover:bg-primary hover:text-white rounded-lg p-6 text-center font-medium transition shadow-sm"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">تصاویر مسجد</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white font-medium mb-1">{item.title}</p>
                      <p className="text-white/70 text-sm">{item.date}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
