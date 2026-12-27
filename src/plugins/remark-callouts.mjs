import { visit } from 'unist-util-visit';

const CALLOUT_REGEX =
  /^\[!(NOTE|INFO|TIP|IMPORTANT|WARNING|CAUTION|DANGER)\](?:[ \t]+([^\r\n]+))?(?:\r?\n|$)/i;

const VARIANT_MAP = {
  note: { variant: 'info', label: 'Note' },
  info: { variant: 'info', label: 'Info' },
  tip: { variant: 'tip', label: 'Tip' },
  important: { variant: 'important', label: 'Important' },
  warning: { variant: 'warning', label: 'Warning' },
  caution: { variant: 'danger', label: 'Caution' },
  danger: { variant: 'danger', label: 'Danger' },
};

export function remarkCallouts() {
  return (tree) => {
    visit(tree, 'blockquote', (node) => {
      if (!node.children || node.children.length === 0) return;

      const firstParagraph = node.children[0];
      if (
        firstParagraph.type !== 'paragraph' ||
        !firstParagraph.children ||
        firstParagraph.children.length === 0
      ) {
        return;
      }

      const firstChild = firstParagraph.children[0];
      if (firstChild.type !== 'text' || typeof firstChild.value !== 'string') {
        return;
      }

      const match = firstChild.value.match(CALLOUT_REGEX);
      if (!match) return;

      const rawType = match[1].toLowerCase();
      const customTitle = match[2]?.trim();
      const meta = VARIANT_MAP[rawType] ?? { variant: 'info', label: 'Note' };
      const titleText = customTitle || meta.label;

      // Strip the [!TYPE] header from the first text node
      const remaining = firstChild.value.slice(match[0].length);
      if (remaining.length > 0) {
        firstChild.value = remaining;
      } else {
        firstParagraph.children.shift();
        // Also drop leading break node if present
        if (firstParagraph.children[0]?.type === 'break') {
          firstParagraph.children.shift();
        }
        if (firstParagraph.children.length === 0) {
          node.children.shift();
        }
      }

      const titleNode = {
        type: 'paragraph',
        data: {
          hName: 'div',
          hProperties: {
            className: ['callout-title'],
          },
        },
        children: [{ type: 'text', value: titleText }],
      };

      const bodyWrapper = {
        type: 'blockquote',
        data: {
          hName: 'div',
          hProperties: {
            className: ['callout-body'],
          },
        },
        children: [...node.children],
      };

      node.data = {
        ...(node.data || {}),
        hName: 'aside',
        hProperties: {
          className: ['callout', `callout-${meta.variant}`],
          'data-callout': meta.variant,
        },
      };

      node.children = [titleNode, bodyWrapper];
    });
  };
}
