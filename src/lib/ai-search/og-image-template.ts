/**
 * Satori JSX node built as plain JS object (no JSX transform needed).
 * 1200×630, Editorial Minimal, dark bg, saffron accent.
 */

export interface OgTemplateInput {
  title: string;
  category: string;
  author: string;
  date: string;
}

type SatoriNode = {
  type: string;
  props: Record<string, unknown> & { children?: unknown };
};

const el = (
  type: string,
  props: Record<string, unknown>,
  ...children: unknown[]
): SatoriNode => ({
  type,
  props: {
    ...props,
    children: children.length === 1 ? children[0] : children,
  },
});

export function ogTemplate(i: OgTemplateInput): SatoriNode {
  return el(
    'div',
    {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px',
        backgroundColor: '#0F0F10',
        color: '#EDEDEE',
        fontFamily: 'Be Vietnam Pro',
      },
    },
    el(
      'div',
      { style: { display: 'flex', flexDirection: 'column', gap: '16px' } },
      el(
        'div',
        {
          style: {
            display: 'flex',
            fontSize: '20px',
            color: '#E5B341',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          },
        },
        i.category,
      ),
      el(
        'div',
        {
          style: {
            display: 'flex',
            fontSize: '64px',
            fontWeight: 700,
            lineHeight: 1.15,
            color: '#EDEDEE',
            maxWidth: '1056px',
          },
        },
        i.title,
      ),
    ),
    el(
      'div',
      {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '24px',
          color: '#9A9A9E',
          borderTop: '2px solid #E5B341',
          paddingTop: '24px',
        },
      },
      el('div', { style: { display: 'flex' } }, `${i.author} · nguyennlt.com`),
      el('div', { style: { display: 'flex' } }, i.date),
    ),
  );
}
