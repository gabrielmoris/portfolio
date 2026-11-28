import { getFormatter } from 'next-intl/server';
import { getMeData } from '@/features/loader';
import { FileView } from '@/features/showcase/fileView';
import { getCurrentLocale } from '@/i18n/locale';

export default async function EducationPage() {
  const locale = await getCurrentLocale();
  const [{ education }, format] = await Promise.all([
    getMeData(locale),
    getFormatter(),
  ]);
  const year = (date: Date) => format.dateTime(date, { year: 'numeric' });

  return (
    <FileView title={education.title}>
      <ol className="flex flex-col gap-6">
        {education.entries.map((entry) => (
          <li key={entry.name} className="flex flex-col gap-1">
            <h2 className="font-semibold">{entry.name}</h2>
            <p className="text-muted-foreground text-sm">
              {entry.institution} · {entry.location}
            </p>
            <p className="text-muted-foreground text-sm">
              {entry.end
                ? `${year(entry.start)} – ${year(entry.end)}`
                : year(entry.start)}
            </p>
          </li>
        ))}
      </ol>
    </FileView>
  );
}
