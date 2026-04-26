import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { SmoothScrollProvider } from '@/components/common/SmoothScrollProvider'
import { PageTransition } from '@/components/common/PageTransition'

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScrollProvider>
      <div className="site-shell min-h-screen bg-background font-sans text-foreground antialiased">
        <Header />
        <PageTransition>
          <main className="min-h-screen">{children}</main>
        </PageTransition>
        <Footer />
      </div>
    </SmoothScrollProvider>
  )
}
