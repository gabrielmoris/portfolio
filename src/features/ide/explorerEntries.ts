export type ExplorerFile = { kind: 'file'; label: string; href: string };

export type ExplorerFolder = {
  kind: 'folder';
  label: string;
  children: ExplorerFile[];
};

export type ExplorerNode = ExplorerFile | ExplorerFolder;

type Input = {
  experience: { slug: string }[];
  projects: { slug: string }[];
};

const file = (label: string, href: string): ExplorerFile => ({
  kind: 'file',
  label,
  href,
});

export const buildExplorerTree = ({
  experience,
  projects,
}: Input): ExplorerNode[] => [
  file('README.md', '/'),
  file('about.md', '/about'),
  {
    kind: 'folder',
    label: 'experience',
    children: experience.map(({ slug }) =>
      file(`${slug}.md`, `/experience/${slug}`)
    ),
  },
  {
    kind: 'folder',
    label: 'projects',
    children: projects.map(({ slug }) =>
      file(`${slug}.md`, `/projects/${slug}`)
    ),
  },
  file('skills.md', '/skills'),
  file('education.md', '/education'),
];

export const listOpenableFiles = (tree: ExplorerNode[]): ExplorerFile[] => [
  ...tree.flatMap((node) => (node.kind === 'file' ? [node] : node.children)),
  file('projects/', '/projects'),
];
