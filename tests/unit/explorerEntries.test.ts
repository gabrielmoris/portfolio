import { describe, expect, it } from 'vitest';
import {
  buildExplorerTree,
  listOpenableFiles,
} from '@/features/ide/explorerEntries';
import { getExperienceData, getProjectsData } from '@/features/loader';
import { routing } from '@/i18n/routing';

describe('buildExplorerTree', () => {
  it('lists the files and folders in explorer order', () => {
    const tree = buildExplorerTree({ experience: [], projects: [] });

    expect(tree.map((node) => node.label)).toEqual([
      'README.md',
      'about.md',
      'experience',
      'projects',
      'skills.md',
      'education.md',
    ]);
  });

  it('links each experience and project file to its own page', () => {
    const tree = buildExplorerTree({
      experience: [{ slug: 'smartseer' }],
      projects: [{ slug: 'refhub' }],
    });
    const files = listOpenableFiles(tree);

    expect(files).toContainEqual({
      kind: 'file',
      label: 'smartseer.md',
      href: '/experience/smartseer',
    });
    expect(files).toContainEqual({
      kind: 'file',
      label: 'refhub.md',
      href: '/projects/refhub',
    });
  });

  it.each(routing.locales)(
    'has one openable page per content file, plus the projects list (%s)',
    async (locale) => {
      const [experience, projects] = await Promise.all([
        getExperienceData(locale),
        getProjectsData(locale),
      ]);
      const files = listOpenableFiles(
        buildExplorerTree({ experience, projects })
      );
      const hrefs = files.map((file) => file.href);

      expect(new Set(hrefs).size).toBe(hrefs.length);
      expect(files).toHaveLength(4 + experience.length + projects.length + 1);
    }
  );
});
