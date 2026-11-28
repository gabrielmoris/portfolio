import { getMeData } from '@/features/loader';
import { FileView } from '@/features/showcase/fileView';
import { MarkdownBody } from '@/features/showcase/markdownBody';
import { getCurrentLocale } from '@/i18n/locale';

export default async function AboutPage() {
  const locale = await getCurrentLocale();
  const { about } = await getMeData(locale);

  return (
    <FileView title={about.title}>
      <MarkdownBody>{about.content}</MarkdownBody>
    </FileView>
  );
}
