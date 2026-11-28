import { getMeData } from '@/features/loader';
import { FileView, TechList } from '@/features/showcase/fileView';
import { MarkdownBody } from '@/features/showcase/markdownBody';
import { getCurrentLocale } from '@/i18n/locale';

export default async function SkillsPage() {
  const locale = await getCurrentLocale();
  const { skills } = await getMeData(locale);

  return (
    <FileView title={skills.title}>
      <div className="flex flex-col gap-5">
        {skills.groups.map((group) => (
          <section key={group.name} className="flex flex-col gap-2">
            <h2 className="text-muted-foreground text-sm">{group.name}</h2>
            <TechList items={group.items} />
          </section>
        ))}
      </div>
      <MarkdownBody>{skills.content}</MarkdownBody>
    </FileView>
  );
}
