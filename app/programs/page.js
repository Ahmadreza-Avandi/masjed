import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { programsData } from '@/lib/dummy-data'
import { Calendar, Clock } from 'lucide-react'
import Link from 'next/link'

export default function ProgramsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">برنامه‌های مسجد</h1>
            <p className="text-lg opacity-90">برنامه‌های روزانه، هفتگی و مناسبتی مسجد جامع میناب</p>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-8 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {['daily', 'weekly', 'occasions', 'quran', 'education', 'cultural'].map((type) => (
                <Link
                  key={type}
                  href={`/programs/${type}`}
                  className="bg-white hover:bg-primary hover:text-white rounded-lg p-4 text-center font-medium transition shadow-sm"
                >
                  {type === 'daily' && 'روزانه'}
                  {type === 'weekly' && 'هفتگی'}
                  {type === 'occasions' && 'مناسبت‌ها'}
                  {type === 'quran' && 'قرآنی'}
                  {type === 'education' && 'آموزشی'}
                  {type === 'cultural' && 'فرهنگی'}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Programs List */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programsData.map((program) => (
                <div
                  key={program.id}
                  className="bg-white border border-border rounded-lg shadow-md p-6 hover:shadow-lg transition"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <span className="bg-secondary px-3 py-1 rounded-full text-sm font-medium">
                      {program.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                  <p className="text-muted-foreground mb-4">{program.description}</p>
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <Calendar className="w-4 h-4" />
                    <span>{program.schedule}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Weekly Schedule Table */}
        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">برنامه هفتگی</h2>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-primary text-white">
                    <tr>
                      <th className="px-4 py-3 text-right">روز</th>
                      <th className="px-4 py-3 text-right">صبح</th>
                      <th className="px-4 py-3 text-right">ظهر</th>
                      <th className="px-4 py-3 text-right">عصر</th>
                      <th className="px-4 py-3 text-right">مغرب و عشا</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      { day: 'شنبه', morning: 'درس خارج', dhuhr: 'نماز جماعت', asr: '-', evening: 'نماز جماعت' },
                      { day: 'یک‌شنبه', morning: 'درس خارج', dhuhr: 'نماز جماعت', asr: '-', evening: 'نماز جماعت' },
                      { day: 'دوشنبه', morning: 'درس خارج', dhuhr: 'نماز جماعت', asr: 'کلاس احکام', evening: 'نماز جماعت' },
                      { day: 'سه‌شنبه', morning: 'درس خارج', dhuhr: 'نماز جماعت', asr: '-', evening: 'نماز جماعت' },
                      { day: 'چهارشنبه', morning: 'درس خارج', dhuhr: 'نماز جماعت', asr: 'کلاس احکام', evening: 'نماز جماعت' },
                      { day: 'پنج‌شنبه', morning: '-', dhuhr: 'نماز جماعت', asr: 'محفل انس با قرآن', evening: 'نماز جماعت' },
                      { day: 'جمعه', morning: '-', dhuhr: 'نماز جمعه', asr: '-', evening: 'نماز جماعت' },
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-secondary/20">
                        <td className="px-4 py-3 font-semibold">{row.day}</td>
                        <td className="px-4 py-3 text-muted-foreground">{row.morning}</td>
                        <td className="px-4 py-3 text-muted-foreground">{row.dhuhr}</td>
                        <td className="px-4 py-3 text-muted-foreground">{row.asr}</td>
                        <td className="px-4 py-3 text-muted-foreground">{row.evening}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
