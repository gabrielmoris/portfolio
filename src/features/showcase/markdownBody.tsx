import Markdown from 'react-markdown';

type Props = {
  children: string;
};

const isExternal = (href?: string) => Boolean(href?.match(/^https?:\/\//));

export const MarkdownBody = ({ children }: Props) => (
  <div className="prose prose-neutral dark:prose-invert prose-headings:font-semibold prose-h2:before:text-muted-foreground prose-h2:before:mr-2 max-w-none">
    <Markdown
      components={{
        a: ({ href, children }) =>
          isExternal(href) ? (
            <a href={href} target="_blank" rel="noopener">
              {children}
            </a>
          ) : (
            <a href={href}>{children}</a>
          ),
      }}
    >
      {children}
    </Markdown>
  </div>
);
