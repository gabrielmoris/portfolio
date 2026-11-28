'use client';

import {
  IconChevronRight,
  IconFileText,
  IconFolder,
  IconFolderOpen,
} from '@tabler/icons-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { Link, usePathname } from '@/i18n/navigation';
import type { ExplorerNode } from './explorerEntries';

type Props = {
  title: string;
  nodes: ExplorerNode[];
};

const touchRow = 'max-md:h-11'; // for phones bigger "hitbox" for touch.

export const ExplorerMenu = ({ title, nodes }: Props) => {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const closeSheet = () => setOpenMobile(false);

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="tracking-wide uppercase">
        {title}
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {nodes.map((node) =>
            node.kind === 'file' ? (
              <SidebarMenuItem key={node.href}>
                <SidebarMenuButton
                  className={touchRow}
                  isActive={pathname === node.href}
                  render={
                    <Link
                      href={node.href}
                      onClick={closeSheet}
                      aria-current={pathname === node.href ? 'page' : undefined}
                    />
                  }
                >
                  <IconFileText aria-hidden="true" />
                  <span>{node.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ) : (
              <Collapsible
                key={node.label}
                defaultOpen
                render={<SidebarMenuItem />}
              >
                <CollapsibleTrigger
                  render={<SidebarMenuButton className={touchRow} />}
                >
                  <IconChevronRight
                    aria-hidden="true"
                    className="transition-transform in-data-panel-open:rotate-90"
                  />
                  <IconFolder
                    aria-hidden="true"
                    className="in-data-panel-open:hidden"
                  />
                  <IconFolderOpen
                    aria-hidden="true"
                    className="hidden in-data-panel-open:block"
                  />
                  <span>{node.label}</span>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {node.children.map((child) => (
                      <SidebarMenuSubItem key={child.href}>
                        <SidebarMenuSubButton
                          className={touchRow}
                          isActive={pathname === child.href}
                          render={
                            <Link
                              href={child.href}
                              onClick={closeSheet}
                              aria-current={
                                pathname === child.href ? 'page' : undefined
                              }
                            />
                          }
                        >
                          <IconFileText aria-hidden="true" />
                          <span>{child.label}</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
            )
          )}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};
