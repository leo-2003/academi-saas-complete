import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AcademiSaaS - Sistema de Gestión Académica',
  description: 'Plataforma completa de gestión académica para instituciones educativas modernas',
  keywords: 'gestión académica, estudiantes, profesores, tareas, calificaciones, educación',
  authors: [{ name: 'AcademiSaaS Team' }],
  creator: 'AcademiSaaS',
  publisher: 'AcademiSaaS',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://academi-saas.netlify.app',
    siteName: 'AcademiSaaS',
    title: 'AcademiSaaS - Sistema de Gestión Académica',
    description: 'Plataforma completa de gestión académica para instituciones educativas modernas',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AcademiSaaS Dashboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AcademiSaaS - Sistema de Gestión Académica',
    description: 'Plataforma completa de gestión académica para instituciones educativas modernas',
    images: ['/twitter-image.png'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="h-full">
      <head>
        {/* Preload critical resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        
        {/* Security headers */}
        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://*.supabase.co https://*.netlify.app;" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        
        {/* Performance hints */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        
        {/* Theme colors */}
        <meta name="theme-color" content="#3b82f6" />
        <meta name="msapplication-TileColor" content="#3b82f6" />
        
        {/* Favicon and touch icons */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        
        {/* Manifest */}
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="h-full bg-gray-50 font-sans antialiased">
        {/* Loading indicator */}
        <div id="loading-indicator" className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 z-50 transform -translate-y-full transition-transform duration-300"></div>
        
        {/* Main application content */}
        <div className="min-h-full">
          {children}
        </div>
        
        {/* Toast notifications container */}
        <div id="toast-container" className="fixed top-4 right-4 z-50 space-y-2"></div>
        
        {/* Modal container */}
        <div id="modal-container" className="relative z-50"></div>
        
        {/* Error boundary fallback */}
        <div id="error-fallback" className="hidden fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Ha ocurrido un error</h2>
            <p className="text-gray-600 mb-4">Por favor, recarga la página e inténtalo de nuevo.</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Recargar página
            </button>
          </div>
        </div>

        {/* Global scripts */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Global error handler
              window.onerror = function(msg, url, lineNo, columnNo, error) {
                console.error('Global error:', error);
                return false;
              };
              
              // Unhandled promise rejection handler
              window.addEventListener('unhandledrejection', function(event) {
                console.error('Unhandled promise rejection:', event.reason);
              });
              
              // Performance monitoring
              if (typeof window !== 'undefined' && 'performance' in window) {
                window.addEventListener('load', function() {
                  setTimeout(function() {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    if (perfData) {
                      console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
                    }
                  }, 0);
                });
              }
              
              // Dark mode support
              const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
              function handleColorSchemeChange(e) {
                document.documentElement.classList.toggle('dark', e.matches);
              }
              mediaQuery.addListener(handleColorSchemeChange);
              handleColorSchemeChange(mediaQuery);
            `,
          }}
        />
      </body>
    </html>
  )
}