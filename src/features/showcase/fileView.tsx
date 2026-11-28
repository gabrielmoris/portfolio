import type { ComponentProps, ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

type Props = {
  title: string;
  children: ReactNode;
};

const FileFrame = (props: ComponentProps<'article'>) => (
  <article
    className="flex max-w-3xl flex-col gap-6 px-4 py-8 md:px-10 md:py-12"
    {...props}
  />
);

export const FileView = ({ title, children }: Props) => (
  <FileFrame>
    <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
      {title}
    </h1>
    {children}
  </FileFrame>
);

export const FileViewSkeleton = () => (
  <FileFrame aria-busy="true">
    <Skeleton className="h-8 w-2/3 md:h-9" />
    <div className="flex flex-col gap-2">
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-5 w-4/5" />
    </div>
    <div className="flex flex-wrap gap-1.5">
      {['w-14', 'w-20', 'w-16', 'w-24'].map((width) => (
        <Skeleton key={width} className={`h-6 ${width}`} />
      ))}
    </div>
    <div className="flex flex-col gap-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/5" />
    </div>
  </FileFrame>
);

export const TechList = ({ items }: { items: string[] }) =>
  items.length > 0 && (
    <ul className="flex flex-wrap gap-1.5 text-xs">
      {items.map((item) => (
        <li key={item}>
          <Badge variant="secondary">{item}</Badge>
        </li>
      ))}
    </ul>
  );
