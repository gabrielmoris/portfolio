import Image from 'next/image';
import { notFound } from 'next/navigation';
import { locale as rootLocale } from 'next/root-params';
import { hasLocale } from 'next-intl';
import { getFormatter, getTranslations } from 'next-intl/server';
import { IconExternalLink } from '@tabler/icons-react';
import { buttonVariants } from '@/components/ui/button';
import * as images from '@/content/images';
import { getProjectData, getProjectsData } from '@/features/loader';
import { FileView, TechList } from '@/features/showcase/fileView';
import { MarkdownBody } from '@/features/showcase/markdownBody';
import { getCurrentLocale, ogLocales } from '@/i18n/locale';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) return [];

  const projects = await getProjectsData(locale);
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getCurrentLocale();

  const project = await getProjectData(locale, slug);

  if (!project) notFound();

  const coverImages = () => {
    if (!project.cover) return {};
    const coverImage = images[project.cover.image];
    return {
      images: [
        {
          url: coverImage.src,
          width: coverImage.width,
          height: coverImage.height,
          alt: project.cover.alt,
        },
      ],
    };
  };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/${locale}/projects/${project.slug}`,
      siteName: 'Gabriel C. Moris',
      ...coverImages(),
      locale: ogLocales[locale],
      type: 'website',
    },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<'/[locale]/projects/[slug]'>) {
  const { slug } = await params;
  const locale = await getCurrentLocale();
  const [project, format, t] = await Promise.all([
    getProjectData(locale, slug),
    getFormatter(),
    getTranslations('Project'),
  ]);

  if (!project) notFound();

  const links = Object.entries(project.links).filter(
    (entry): entry is [keyof typeof project.links, string] => Boolean(entry[1])
  );

  return (
    <FileView title={project.title}>
      <div className="flex flex-col gap-2">
        <p className="text-muted-foreground text-base md:text-lg">
          {project.summary}
        </p>
        <p className="text-muted-foreground text-sm">
          {project.role} ·{' '}
          {format.dateTime(project.date, { month: 'short', year: 'numeric' })}
        </p>
      </div>

      {project.cover && (
        <Image
          src={images[project.cover.image]}
          alt={project.cover.alt}
          className="bg-muted w-full max-w-40 rounded-lg border"
          sizes="(min-width: 768px) 48rem, 100vw"
        />
      )}

      <TechList items={project.tech} />

      {links.length > 0 && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {links.map(([key, url]) => (
            <li key={key}>
              <a
                href={url}
                target="_blank"
                rel="noopener"
                className={buttonVariants({
                  variant: 'link',
                  className: 'text-foreground h-11 px-0',
                })}
              >
                {t(`links.${key}`)}
                <IconExternalLink aria-hidden="true" className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      )}

      <MarkdownBody>{project.content}</MarkdownBody>
    </FileView>
  );
}
