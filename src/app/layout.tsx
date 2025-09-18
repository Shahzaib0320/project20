import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'

export const metadata = {
  title: 'NextZone Store',
  description: 'Amazon-style frontend store using Next.js 15 + Tailwind',
}

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-white shadow sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-yellow-500">NextZone</h1>
            <nav className="flex gap-6 font-medium text-yellow-600">
              <Link href="/">Home</Link>
              <Link href="/products">Products</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </header>
        <main className="container mx-auto px-6 py-10">{children}</main>
        <footer className="bg-white border-t mt-10 py-6 text-center text-sm text-gray-500">
          © 2025 NextZone. All rights reserved.
        </footer>
      </body>
    </html>
  )
}

export default Layout
