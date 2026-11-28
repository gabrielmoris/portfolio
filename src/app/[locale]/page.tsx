import { getMeData } from '@/features/loader';
import { ReadmeSection } from '@/features/showcase/readmeSection';
import { getCurrentLocale } from '@/i18n/locale';

export default async function Home() {
  const locale = await getCurrentLocale();
  const { about } = await getMeData(locale);

  return <ReadmeSection about={about} />;
}
