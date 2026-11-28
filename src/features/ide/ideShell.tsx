import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { ThemeToggler } from '@/components/themeToggler';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenuButton,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { buttonVariants } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { type ExplorerNode, listOpenableFiles } from './explorerEntries';
import { ExplorerMenu } from './explorerMenu';
import { ExplorerToggle } from './explorerToggle';
import { LanguageSwitcher } from './languageSwitcher';
import { TabBar } from './tabBar';

type Props = {
  tree: ExplorerNode[];
  children: ReactNode;
};

export const IdeShell = async ({ tree, children }: Props) => {
  const t = await getTranslations('Ide');

  return (
    <SidebarProvider>
      <a
        href="#content"
        className={buttonVariants({
          variant: 'outline',
          className:
            'sr-only z-50 focus:not-sr-only focus:fixed focus:top-2 focus:left-2',
        })}
      >
        {t('skipToContent')}
      </a>

      <Sidebar mobileTitle={t('explorer')}>
        <SidebarHeader className="h-12 justify-center border-b">
          <SidebarMenuButton render={<Link href="/" />} className="max-md:h-11">
            ~/gabrielcmoris
          </SidebarMenuButton>
        </SidebarHeader>
        <SidebarContent>
          <nav aria-label={t('explorer')}>
            <ExplorerMenu title={t('explorer')} nodes={tree} />
          </nav>
        </SidebarContent>
      </Sidebar>

      <div className="flex min-h-svh min-w-0 flex-1 flex-col">
        <header className="bg-muted/40 sticky top-0 z-40 flex h-12 shrink-0 items-center border-b backdrop-blur">
          <ExplorerToggle label={t('toggleExplorer')} />
          <TabBar files={listOpenableFiles(tree)} />
          <div className="shrink-0 px-1">
            <ThemeToggler />
          </div>
        </header>

        <main id="content" className="min-w-0 flex-1">
          {children}
        </main>

        <footer className="bg-muted sticky bottom-0 z-40 flex h-8 shrink-0 items-center justify-between border-t pb-[env(safe-area-inset-bottom)] text-xs">
          <LanguageSwitcher />
          <span aria-hidden="true" className="text-muted-foreground px-3">
            UTF-8 · Markdown
          </span>
        </footer>
      </div>
    </SidebarProvider>
  );
};
