"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function AgentMarkdown({
  text,
}: {
  text: string;
}) {
  return (
    <div className="min-w-0 break-words text-[14px] leading-[1.75]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          h1: ({ children }) => (
            <h2 className="mb-3 mt-5 text-xl font-bold tracking-tight">
              {children}
            </h2>
          ),

          h2: ({ children }) => (
            <h2 className="mb-2 mt-5 text-lg font-bold tracking-tight">
              {children}
            </h2>
          ),

          h3: ({ children }) => (
            <h3 className="mb-2 mt-4 text-base font-bold">
              {children}
            </h3>
          ),

          h4: ({ children }) => (
            <h4 className="mb-2 mt-3 text-sm font-semibold">
              {children}
            </h4>
          ),

          h5: ({ children }) => (
            <h5 className="mb-2 mt-3 text-sm font-semibold">
              {children}
            </h5>
          ),

          h6: ({ children }) => (
            <h6 className="mb-2 mt-3 text-sm font-semibold">
              {children}
            </h6>
          ),

          p: ({ children }) => (
            <p className="my-2.5 first:mt-0 last:mb-0 leading-[1.75]">
              {children}
            </p>
          ),

          strong: ({ children }) => (
            <strong className="font-bold">
              {children}
            </strong>
          ),

          em: ({ children }) => (
            <em className="italic">
              {children}
            </em>
          ),

          del: ({ children }) => (
            <del className="opacity-70">
              {children}
            </del>
          ),

          ul: ({ children }) => (
            <ul className="my-3 list-disc space-y-1.5 pl-5 marker:text-primary">
              {children}
            </ul>
          ),

          ol: ({ children, start }) => (
            <ol
              start={start}
              className="my-3 list-decimal space-y-1.5 pl-5"
            >
              {children}
            </ol>
          ),

          li: ({ children }) => (
            <li className="pl-1 leading-relaxed">
              {children}
            </li>
          ),

          hr: () => (
            <hr className="my-5 border-0 border-t border-gray-300 dark:border-gray-700"/>
          ),

          blockquote: ({ children }) => (
            <blockquote className="my-3 border-l-4 border-primary/50 bg-primary/5 py-2 pl-4 pr-3 italic">
              {children}
            </blockquote>
          ),

          table: ({ children }) => (
            <div className="my-4 max-w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
              <table className="w-full border-collapse text-left text-xs leading-relaxed">
                {children}
              </table>
            </div>
          ),

          thead: ({ children }) => (
            <thead className="bg-gray-100 dark:bg-gray-800">
              {children}
            </thead>
          ),

          tbody: ({ children }) => (
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {children}
            </tbody>
          ),

          tr: ({ children }) => (
            <tr className="transition-colors hover:bg-primary/5">
              {children}
            </tr>
          ),

          th: ({ children, style }) => (
            <th
              style={style}
              scope="col"
              className="border-b border-gray-200 px-3 py-3 font-semibold dark:border-gray-700"
            >
              {children}
            </th>
          ),

          td: ({ children, style }) => (
            <td style={style} className="px-3 py-3 align-top">
              {children}
            </td>
          ),

          pre: ({ children }) => (
            <pre className="my-4 max-w-full overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-relaxed text-slate-100">
              {children}
            </pre>
          ),

          code: ({ children, className }) => (
            <code
              className={
                className
                  ? className
                  : "rounded-md bg-gray-200/70 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10"
              }
            >
              {children}
            </code>
          ),

          a: ({ children, href }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all font-medium text-primary underline underline-offset-4"
            >
              {children}
            </a>
          ),

          img: () => null,
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}
