import Navigation from './Navigation'
import ModernFooter from './ModernFooter'

interface LayoutProps {
  children: React.ReactNode
  className?: string
}

export default function Layout({ children, className = "" }: LayoutProps) {
  return (
    <div className={`min-h-screen flex flex-col ${className}`}>
      <Navigation />
      <main className="flex-1">
        {children}
      </main>
      <ModernFooter />
    </div>
  )
}