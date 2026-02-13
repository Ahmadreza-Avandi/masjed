'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Search } from 'lucide-react'
import Link from 'next/link'

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [results] = useState([
    {
      id: 1,
      type: 'خبر',
      title: 'برگزاری محفل انس با قرآن',
      excerpt: 'محفل انس با قرآن کریم با حضور قاریان برجسته...',
      url: '/news/1',
    },
    {
      id: 2,
      type: 'برنامه',
      title: 'کلاس آموزش قرآن',
      excerpt: 'آموزش قرآن، تجوید و معارف اسلامی...',
      url: '/programs',
    },
  ])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">جستجو در سایت</h1>
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو کنید..."
                  className="w-full px-6 py-4 pr-14 rounded-lg text-foreground text-lg focus:outline-none focus:ring-2 focus:ring-white"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {searchQuery ? (
                <div>
                  <p className="text-muted-foreground mb-8">
                    {results.length} نتیجه برای «{searchQuery}»
                  </p>
                  <div className="space-y-6">
                    {results.map((result) => (
                      <Link
                        key={result.id}
                        href={result.url}
                        className="block bg-white border border-border rounded-lg p-6 hover:shadow-lg transition"
                      >
                        <div className="flex items-start gap-4">
                          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                            {result.type}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold mb-2 hover:text-primary">
                              {result.title}
                            </h3>
                            <p className="text-muted-foreground">{result.excerpt}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    عبارت مورد نظر خود را در کادر جستجو وارد کنید
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
