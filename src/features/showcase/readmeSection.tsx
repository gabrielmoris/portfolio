import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import {
  IconBrandGithub,
  IconBrandGitlab,
  IconBrandLinkedin,
  IconMapPin,
  IconWorld,
} from '@tabler/icons-react';
import * as images from '@/content/images';
import { buttonVariants } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import type { About } from '@/features/schema';

type Props = {
  about: About;
};

const linkMeta = {
  github: { label: 'GitHub', Icon: IconBrandGithub },
  linkedin: { label: 'LinkedIn', Icon: IconBrandLinkedin },
  gitlab: { label: 'GitLab', Icon: IconBrandGitlab },
  web: { label: 'Web', Icon: IconWorld },
} as const;

export const ReadmeSection = async ({ about }: Props) => {
  const t = await getTranslations('Readme');
  const links = Object.entries(about.links).filter(
    (entry): entry is [keyof typeof linkMeta, string] => Boolean(entry[1])
  );

  return (
    <div className="flex max-w-3xl flex-col gap-6 px-4 py-8 md:flex-row md:items-start md:gap-8 md:px-10 md:py-14">
      <Image
        src={images[about.photo.image]}
        alt={about.photo.alt}
        width={128}
        height={128}
        fetchPriority="high"
        loading="eager"
        className="bg-muted size-24 shrink-0 rounded-full border object-cover md:size-32"
      />

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h1
            id="readme-title"
            className="text-2xl font-semibold tracking-tight md:text-4xl"
          >
            {about.name}
          </h1>
          <p className="text-muted-foreground text-base md:text-lg">
            {about.headline}
          </p>
          <p className="text-muted-foreground flex items-center gap-1.5 text-sm">
            <IconMapPin aria-hidden="true" className="size-4" />
            {about.location}
          </p>
        </div>

        {links.length > 0 && (
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {links.map(([key, url]) => {
              const { label, Icon } = linkMeta[key];
              return (
                <li key={key}>
                  <a
                    href={url}
                    rel="me noopener"
                    target="_blank"
                    className={buttonVariants({
                      variant: 'link',
                      className: 'text-foreground h-11 px-0',
                    })}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            href="/projects"
            className={buttonVariants({ size: 'lg', className: 'h-11 px-4' })}
          >
            {t('viewProjects')}
          </Link>
          <Link
            href="/about"
            className={buttonVariants({
              variant: 'outline',
              size: 'lg',
              className: 'h-11 px-4',
            })}
          >
            {t('aboutMe')}
          </Link>
        </div>
      </div>
    </div>
  );
};
