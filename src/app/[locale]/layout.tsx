import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../globals.css';
import { cn } from '@/lib/utils';
import { NextIntlClientProvider } from 'next-intl';
import { routing } from '@/i18n/routing';
import { getCurrentLocale, ogLocales } from '@/i18n/locale';
import { ThemeProvider } from '@/components/themeProvider';
import { getExperienceData, getProjectsData } from '@/features/loader';
import { buildExplorerTree } from '@/features/ide/explorerEntries';
import { IdeShell } from '@/features/ide/ideShell';
import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';

interface StaticParams {
  locale: (typeof routing.locales)[number];
}

export function generateStaticParams(): StaticParams[] {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const t = await getTranslations('Metadata');

  return {
    title: { default: 'Gabriel C. Moris', template: '%s · Gabriel C. Moris' },
    description: t('description'),
    metadataBase: new URL('https://gabrielcmoris.com'),
    openGraph: {
      title: 'Gabriel C. Moris',
      description: t('description'),
      siteName: 'Gabriel C. Moris',
      locale: ogLocales[locale],
      type: 'website',
    },
  };
}

const geistHeading = Geist({ subsets: ['latin'], variable: '--font-heading' });

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export default async function RootLayout({
  children,
}: LayoutProps<'/[locale]'>) {
  const locale = await getCurrentLocale();
  const [experience, projects] = await Promise.all([
    getExperienceData(locale),
    getProjectsData(locale),
  ]);
  const explorerTree = buildExplorerTree({ experience, projects });

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn(
        'h-full',
        'antialiased',
        geistSans.variable,
        geistMono.variable,
        geistHeading.variable
      )}
    >
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider>
          <ThemeProvider>
            <IdeShell tree={explorerTree}>
              <Suspense>{children}</Suspense>
            </IdeShell>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
