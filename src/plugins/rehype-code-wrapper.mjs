import { visit } from 'unist-util-visit';

const LANG_LABELS = {
  ts: 'TypeScript',
  tsx: 'TSX',
  typescript: 'TypeScript',
  js: 'JavaScript',
  jsx: 'JSX',
  javascript: 'JavaScript',
  py: 'Python',
  python: 'Python',
  sh: 'Shell',
  bash: 'Bash',
  zsh: 'Zsh',
  md: 'Markdown',
  mdx: 'MDX',
  yaml: 'YAML',
  yml: 'YAML',
  json: 'JSON',
  html: 'HTML',
  css: 'CSS',
  sql: 'SQL',
  rust: 'Rust',
  rs: 'Rust',
  go: 'Go',
  cpp: 'C++',
  c: 'C',
  tex: 'LaTeX',
  latex: 'LaTeX',
  astro: 'Astro',
  plaintext: 'Text',
  text: 'Text',
  txt: 'Text',
};

function getLanguage(preNode) {
  const props = preNode.properties || {};
  const dataLang = props['data-language'] || props.dataLanguage;
  if (typeof dataLang === 'string' && dataLang.trim()) {
    return dataLang.trim().toLowerCase();
  }

  const codeChild = preNode.children?.find(
    (child) => child.type === 'element' && child.tagName === 'code',
  );
  const classList = codeChild?.properties?.className;
  if (Array.isArray(classList)) {
    const langClass = classList.find(
      (c) => typeof c === 'string' && c.startsWith('language-'),
    );
    if (langClass) {
      return langClass.replace('language-', '').toLowerCase();
    }
  }
  return 'text';
}

export function rehypeCodeWrapper() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || typeof index !== 'number') return;
      if (node.tagName !== 'pre') return;

      const preClasses = Array.isArray(node.properties?.className)
        ? node.properties.className
        : [];

      // Skip Mermaid fallbacks
      if (preClasses.includes('mermaid-fallback')) return;

      // Avoid double wrapping
      const parentClasses = Array.isArray(parent.properties?.className)
        ? parent.properties.className
        : [];
      if (parentClasses.includes('code-block')) return;

      const lang = getLanguage(node);
      const label = LANG_LABELS[lang] || lang.toUpperCase();

      const wrapper = {
        type: 'element',
        tagName: 'div',
        properties: {
          className: ['code-block'],
          'data-lang': lang,
        },
        children: [
          {
            type: 'element',
            tagName: 'div',
            properties: {
              className: ['code-header'],
            },
            children: [
              {
                type: 'element',
                tagName: 'span',
                properties: {
                  className: ['code-lang'],
                },
                children: [{ type: 'text', value: label }],
              },
              {
                type: 'element',
                tagName: 'button',
                properties: {
                  type: 'button',
                  className: ['code-copy-btn'],
                  'data-copy-code': 'true',
                  'aria-label': 'Copy code to clipboard',
                },
                children: [{ type: 'text', value: 'Copy' }],
              },
            ],
          },
          node,
        ],
      };

      parent.children[index] = wrapper;
    });
  };
}
