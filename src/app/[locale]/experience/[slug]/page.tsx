import Image from 'next/image';
import { notFound } from 'next/navigation';
import { locale as rootLocale } from 'next/root-params';
import { hasLocale } from 'next-intl';
import { getFormatter, getTranslations } from 'next-intl/server';
import { companies } from '@/content/companies';
import { getExperienceData } from '@/features/loader';
import { FileView, TechList } from '@/features/showcase/fileView';
import { MarkdownBody } from '@/features/showcase/markdownBody';
import { getCurrentLocale } from '@/i18n/locale';
import { routing } from '@/i18n/routing';

export async function generateStaticParams() {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) return [];

  const experience = await getExperienceData(locale);
  return experience.map(({ slug }) => ({ slug }));
}

export default async function ExperiencePage({
  params,
}: PageProps<'/[locale]/experience/[slug]'>) {
  const { slug } = await params;
  const locale = await getCurrentLocale();
  const [experience, format, t] = await Promise.all([
    getExperienceData(locale),
    getFormatter(),
    getTranslations('Experience'),
  ]);

  const job = experience.find((item) => item.slug === slug);
  if (!job) notFound();

  const company = companies[job.company];
  const month = (date: Date) =>
    format.dateTime(date, { month: 'short', year: 'numeric' });

  return (
    <FileView title={job.role}>
      <div className="flex items-center gap-3">
        <Image
          src={company.logo}
          alt=""
          width={40}
          height={40}
          className="size-10 rounded-md border bg-white object-contain p-1"
        />
        <div className="flex flex-col text-sm">
          <span className="font-semibold">{job.companyName}</span>
          <span className="text-muted-foreground">
            {month(job.start)} – {job.end ? month(job.end) : t('present')} ·{' '}
            {job.location} · {t(`employment.${job.employment}`)}
          </span>
        </div>
      </div>
      <TechList items={job.tech} />
      <MarkdownBody>{job.content}</MarkdownBody>
    </FileView>
  );
}
