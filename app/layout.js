import './globals.css'

export const metadata = {
  title: 'Carta de Presentación',
  description: 'Mi carta de presentación profesional',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
