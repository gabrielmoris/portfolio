'use client';

import { IconLayoutSidebar } from '@tabler/icons-react';
import { Button } from '@/components/ui/button';
import { useSidebar } from '@/components/ui/sidebar';

export const ExplorerToggle = ({ label }: { label: string }) => {
  const { isMobile, open, openMobile, toggleSidebar } = useSidebar();

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-11 shrink-0"
      aria-label={label}
      aria-expanded={isMobile ? openMobile : open}
      onClick={toggleSidebar}
    >
      <IconLayoutSidebar aria-hidden="true" className="size-5" />
    </Button>
  );
};
