import type { Metadata } from 'next'
import { Inter, Noto_Sans_Ethiopic } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'

const inter = Inter({ subsets: ['latin'] })
const notoSansEthiopic = Noto_Sans_Ethiopic({ 
  subsets: ['ethiopic'],
  variable: '--font-ethiopic',
})

export const metadata: Metadata = {
  title: 'Ethio Massage - Traditional Ethiopian Healing',
  description: 'Professional massage therapy in Addis Ababa. Traditional Ethiopian massage, Swedish, deep tissue.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.className} ${notoSansEthiopic.variable}`}>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}




// import type { Metadata } from 'next'
// import { Inter, Noto_Sans_Ethiopic } from 'next/font/google'
// import './globals.css'

// const inter = Inter({ subsets: ['latin'] })
// const notoSansEthiopic = Noto_Sans_Ethiopic({ 
//   subsets: ['ethiopic'],
//   variable: '--font-ethiopic',
// })

// export const metadata: Metadata = {
//   title: 'Ethio Massage - Traditional Ethiopian Healing',
//   description: 'Professional massage therapy in Addis Ababa. Traditional Ethiopian massage, Swedish, deep tissue.',
// }

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//     <html lang="en" className={`${inter.className} ${notoSansEthiopic.variable}`}>
//       <body>
//         {children}
//       </body>
//     </html>
//   )
// }
