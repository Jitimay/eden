import '../globals.css';

export default function AdminLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
