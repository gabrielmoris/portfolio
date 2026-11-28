import { getTranslations } from 'next-intl/server';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getProjectsData } from '@/features/loader';
import { FileView, TechList } from '@/features/showcase/fileView';
import { getCurrentLocale } from '@/i18n/locale';
import { Link } from '@/i18n/navigation';

export default async function ProjectsPage() {
  const locale = await getCurrentLocale();
  const [projects, t] = await Promise.all([
    getProjectsData(locale),
    getTranslations('Projects'),
  ]);

  return (
    <FileView title={t('title')}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="focus-visible:ring-ring/50 block h-full rounded-xl outline-none focus-visible:ring-3"
            >
              <Card size="sm" className="hover:bg-muted/50 h-full">
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  {project.featured && (
                    <CardAction>
                      <Badge>{t('featured')}</Badge>
                    </CardAction>
                  )}
                  <CardDescription>{project.summary}</CardDescription>
                </CardHeader>
                <CardContent>
                  <TechList items={project.tech.slice(0, 5)} />
                </CardContent>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </FileView>
  );
}
