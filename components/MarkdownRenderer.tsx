'use client';

import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import { Check, Copy } from 'lucide-react';
import { DiagramBlock } from './Diagrams';

function CopyCodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="code-block-wrap">
      <div className="code-block-bar">
        <span className="code-lang">{language || 'code'}</span>
        <button type="button" onClick={handleCopy} className="code-copy-btn">
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? '已复制' : '复制代码'}</span>
        </button>
      </div>
      <pre className="code-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="doc-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeSlug, rehypeKatex]}
        components={{
          code(props) {
            const { className, children, ...rest } = props;
            const match = /language-([^\s]+)/.exec(className || '');
            const raw = String(children).replace(/\n$/, '');

            if (match && match[1].startsWith('diagram:')) {
              const diagramName = match[1].replace('diagram:', '');
              return <DiagramBlock name={diagramName} />;
            }

            if (match) {
              return <CopyCodeBlock language={match[1]} code={raw} />;
            }

            // Inline code vs multiline block without lang
            if (raw.includes('\n')) {
              return <CopyCodeBlock language="text" code={raw} />;
            }

            return (
              <code className="inline-code" {...rest}>
                {children}
              </code>
            );
          },
          pre({ children }) {
            return <>{children}</>;
          },
          table({ children }) {
            return (
              <div className="table-scroll">
                <table>{children}</table>
              </div>
            );
          },
          a({ href, children }) {
            const isExternal = href?.startsWith('http');
            return (
              <a
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
