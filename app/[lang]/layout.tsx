import '../globals.css';

import { notFound } from 'next/navigation';

export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{lang:string}>}) {
  const {lang} = await params;
  if (lang !== 'fr' && lang !== 'en') notFound();
  return <html lang={lang} data-scroll-behavior="smooth"><body>{children}</body></html>;
}
