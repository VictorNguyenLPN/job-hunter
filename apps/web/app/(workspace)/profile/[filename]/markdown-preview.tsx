import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function MarkdownPreview({ text }: { text: string }) {
  return (
    <article className="workspace-panel min-h-[65svh] overflow-auto p-(--panel-padding) leading-relaxed wrap-anywhere [&_blockquote]:border-l-2 [&_blockquote]:pl-4 [&_h1]:text-2xl [&_h2]:text-xl [&_h3]:text-lg [&_li]:ml-6 [&_ol]:list-decimal [&_pre]:overflow-auto [&_pre]:rounded-lg [&_pre]:bg-muted [&_pre]:p-3 [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2 [&_ul]:list-disc [&>*+*]:mt-(--row-padding)">
      <Markdown
        skipHtml
        remarkPlugins={[remarkGfm]}
        components={{
          // A private document can reference external tracking URLs.
          img: ({ alt }) => <span>{alt}</span>,
          a: ({ children }) => <span className="underline">{children}</span>,
        }}
      >
        {text}
      </Markdown>
    </article>
  );
}
