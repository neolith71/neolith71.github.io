import { visit } from 'unist-util-visit';

export function remarkMermaid() {
  return (tree) => {
    visit(tree, 'code', (node, index, parent) => {
      if (!parent || typeof index !== 'number') return;
      if (node.lang?.toLowerCase() !== 'mermaid') return;

      const source = node.value || '';

      parent.children[index] = {
        type: 'mermaidDiagram',
        data: {
          hName: 'div',
          hProperties: {
            className: ['mermaid-diagram'],
            'data-mermaid': source,
          },
          hChildren: [
            {
              type: 'element',
              tagName: 'pre',
              properties: {
                className: ['mermaid-fallback'],
              },
              children: [
                {
                  type: 'text',
                  value: source,
                },
              ],
            },
          ],
        },
      };
    });
  };
}
