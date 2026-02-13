import Link from 'next/link'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-primary/80 text-white px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold mb-4">۴۰۴</h1>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">صفحه یافت نشد</h2>
        <p className="text-lg mb-8 opacity-90">
          متأسفانه صفحه مورد نظر شما یافت نشد.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/90 transition"
        >
          <Home className="w-6 h-6" />
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </div>
  )
}
