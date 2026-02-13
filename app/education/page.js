import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { educationData } from '@/lib/dummy-data'
import { BookOpen } from 'lucide-react'
import Link from 'next/link'

export default function EducationPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">آموزش و معارف اسلامی</h1>
            <p className="text-lg opacity-90">کلاس‌های آموزشی، سخنرانی‌ها و منابع علمی</p>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
              {['rulings', 'quran', 'speeches', 'articles', 'files', 'qa', 'women', 'children'].map((cat) => (
                <Link
                  key={cat}
                  href={`/education/${cat}`}
                  className="bg-white hover:bg-primary hover:text-white rounded-lg p-3 text-center text-sm font-medium transition shadow-sm"
                >
                  {cat === 'rulings' && 'احکام'}
                  {cat === 'quran' && 'قرآن'}
                  {cat === 'speeches' && 'سخنرانی'}
                  {cat === 'articles' && 'مقالات'}
                  {cat === 'files' && 'فایل‌ها'}
                  {cat === 'qa' && 'پاسخ شرعی'}
                  {cat === 'women' && 'بانوان'}
                  {cat === 'children' && 'کودکان'}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Education Content */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {educationData.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-border rounded-lg shadow-md p-6 hover:shadow-lg transition"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground mb-4">{item.description}</p>
                  <div className="text-sm text-muted-foreground">
                    مدرس: <span className="font-medium text-foreground">{item.instructor}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
