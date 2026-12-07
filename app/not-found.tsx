import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page Not Found | Mis-Sold Pension Claim',
  // Overrides the layout's default 'index, follow'.
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[#0f2035] mb-4">Page not found</h1>
      <p className="text-lg text-gray-600 mb-6 leading-relaxed">
        The page you were looking for does not exist or has moved. These pages may help:
      </p>
      <ul className="space-y-2 text-[#1e3a5f] underline">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/mis-sold-pension-claims/">Mis-sold pension claims</Link></li>
        <li><Link href="/how-do-i-know-if-my-pension-was-mis-sold/">How do I know if my pension was mis-sold?</Link></li>
        <li><Link href="/make-a-claim/">Make a claim</Link></li>
        <li><Link href="/contact/">Contact us</Link></li>
      </ul>
    </div>
  )
}
