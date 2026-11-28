'use client';

import { useLocale, useTranslations } from 'next-intl';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

export const LanguageSwitcher = () => {
  const t = useTranslations('Ide');
  const pathname = usePathname();
  const current = useLocale();

  return (
    <nav aria-label={t('language')}>
      <ul className="flex">
        {routing.locales.map((locale) => (
          <li key={locale}>
            <Link
              href={pathname}
              locale={locale}
              lang={locale}
              hrefLang={locale}
              aria-current={locale === current ? 'true' : undefined}
              className={buttonVariants({
                variant: 'ghost',
                size: 'sm',
                className: cn(
                  'min-w-11 rounded-none text-xs uppercase',
                  locale !== current && 'text-muted-foreground'
                ),
              })}
            >
              {locale}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
