import './globals.css'

export const metadata = {
  title: 'Kafedra — Школа дизайна и мультимедиа',
  description: 'Практический курс о том, как создаются инсталляции, фестивальные проекты и мультимедиа-шоу.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}