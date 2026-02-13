import { Vazirmatn } from 'next/font/google'
import './globals.css'

const vazir = Vazirmatn({ 
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata = {
  title: 'مسجد جامع میناب | Masjed Jameh Minab',
  description: 'وب‌سایت رسمی مسجد جامع میناب - برنامه‌های مذهبی، آموزشی، فرهنگی و اجتماعی',
  keywords: 'مسجد جامع میناب، مسجد، نماز، قرآن، آموزش دینی، میناب',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={vazir.className}>
        {children}
      </body>
    </html>
  )
}
