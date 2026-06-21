import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TruckClean — Control de Servicios',
  description: 'Control de servicios y facturación de camiones',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
