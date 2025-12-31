import './globals.css'
import { Epilogue, Sora, Poppins, Montserrat } from 'next/font/google'
import { ReactNode } from 'react'
import type { Metadata } from 'next'

const epilogue = Epilogue({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-epilogue',
})

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sora',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
})

export const metadata: Metadata = {
  title: 'NXGEN - Reliable EV Charging That You Can Trust',
  description:
    'NXGEN is a leading provider of innovative and reliable EV charging solutions for homes, businesses, and public spaces.',
}

interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        className={`
          ${epilogue.variable}
          ${sora.variable}
          ${poppins.variable}
          ${montserrat.variable}
          font-poppins
        `}
      >
        {children}
      </body>
    </html>
  )
}

