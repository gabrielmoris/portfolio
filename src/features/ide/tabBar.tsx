'use client';

import { IconX } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import type { ExplorerFile } from './explorerEntries';
import { closeTab, openTab, parseStoredTabs } from './tabs';

const STORAGE_KEY = 'ide:open-tabs';
const CHANGE_EVENT = 'ide:open-tabs-change';

const readTabs = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
};

const writeTabs = (tabs: string[]) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tabs));
  } catch {
    // maybe add error logger
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
};

type Props = {
  files: ExplorerFile[];
};

export const TabBar = ({ files }: Props) => {
  const t = useTranslations('Ide');
  const pathname = usePathname();
  const router = useRouter();
  const activeRef = useRef<HTMLLIElement>(null);

  const pendingClose = useRef<string | null>(null);
  // The last pathname this browser tab opened a tab for. Opening happens
  // only when this browser tab navigates, not on every storage change,
  // otherwise another browser tab showing a page would re-add its tab
  // each time you close it here.
  const openedFor = useRef<string | null>(null);

  const labels = useMemo(
    () => new Map(files.map((file) => [file.href, file.label])),
    [files]
  );
  const known = useMemo(() => new Set(labels.keys()), [labels]);

  const raw = useSyncExternalStore(subscribe, readTabs, () => null);
  const saved = useMemo(() => parseStoredTabs(raw, known), [raw, known]);
  const tabs = known.has(pathname) ? openTab(saved, pathname) : saved;

  useEffect(() => {
    if (raw === null) return;
    let next = saved;
    const closing = pendingClose.current;
    if (closing && closing !== pathname) {
      next = next.filter((tab) => tab !== closing);
      pendingClose.current = null;
    }
    if (openedFor.current !== pathname) {
      openedFor.current = pathname;
      if (known.has(pathname)) next = openTab(next, pathname);
    }
    if (next.join('\n') !== saved.join('\n')) writeTabs(next);
  }, [raw, pathname, saved, known]);

  // Keep the active tab visible when the bar scrolls on phones.
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [pathname, tabs.length]);

  const close = (href: string) => {
    const result = closeTab(tabs, href, pathname);
    if (!result.next) {
      writeTabs(result.tabs);
      return;
    }
    // The README is the last tab and already open: nothing to close to.
    if (result.next === pathname) return;
    pendingClose.current = href;
    router.push(result.next);
  };

  return (
    <nav aria-label={t('openFiles')} className="min-w-0 flex-1 self-stretch">
      <ul className="flex h-full scrollbar-none overflow-x-auto">
        {tabs.map((href) => {
          const label = labels.get(href) ?? href;
          const active = href === pathname;

          return (
            <li
              key={href}
              ref={active ? activeRef : undefined}
              className={cn(
                'group/tab flex shrink-0 items-center border-r text-xs',
                active
                  ? 'bg-background text-foreground shadow-[inset_0_-2px_0_var(--primary)]'
                  : 'bg-muted/40 text-muted-foreground hover:text-foreground'
              )}
              onMouseDown={(e) => {
                if (e.button === 1) e.preventDefault();
              }}
              onAuxClick={(e) => {
                if (e.button !== 1) return;
                e.preventDefault();
                close(href);
              }}
            >
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className="focus-visible:ring-ring flex h-full items-center pr-1 pl-3 outline-none focus-visible:ring-2 focus-visible:ring-inset"
              >
                {label}
              </Link>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => close(href)}
                aria-label={t('closeTab', { file: label })}
                className={cn(
                  'mr-1 md:size-6',
                  !active &&
                    'md:opacity-0 md:group-focus-within/tab:opacity-100 md:group-hover/tab:opacity-100'
                )}
              >
                <IconX aria-hidden="true" className="size-3.5" />
              </Button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
