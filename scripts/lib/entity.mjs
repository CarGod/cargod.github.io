// Shared schema.org entities. Every page with JSON-LD carries the full Person node in its own
// graph, so single-page parsers resolve the author name, profiles and works.
export const layqUrl = 'https://layq.dev';
export const layqSkillRepo = 'https://github.com/CarGod/layq-skill';

export const SITE_URL = 'https://luffyliu.com';
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
// Same @id, url and description as the SoftwareApplication node published on https://layq.dev/.
export const LAYQ_ID = `${layqUrl}/#app`;
export const FANFAN_ID = `${SITE_URL}/fanfan-cards/#app`;
export const COUNCIL_ID = `${SITE_URL}/product-advisory-council/#skill`;
export const VIDEO_ID = `${SITE_URL}/luffy-video-download-helper/#app`;
export const GPTPMT_URL = 'https://gptpmt.com/';
export const GPTPMT_ID = `${GPTPMT_URL}#website`;
export const FANFAN_STORE_URL = 'https://chromewebstore.google.com/detail/ejhmidlnfffkpolnaiflfaojgfbngjba';

export const personRef = Object.freeze({ '@id': PERSON_ID });

// sameAs lists only Luffy's personal identity profiles; products are linked through `owns`.
export const PERSON_SAME_AS = Object.freeze(['https://github.com/CarGod', 'https://x.com/luffyliux']);

export const PERSON_LD = Object.freeze({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Luffy Liu',
  alternateName: ['刘路飞', '劉路飛'],
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/assets/luffy-avatar.png`,
  jobTitle: 'Independent Product Builder',
  knowsAbout: ['AI Agents', 'Prompt Engineering', 'Vibe Coding', 'AI workflows', 'Enterprise AI', 'Model Context Protocol (MCP)', 'Chrome extension development', 'UI Micro-Interactions', 'Product decision-making'],
  sameAs: [...PERSON_SAME_AS],
  owns: [
    { '@type': 'SoftwareApplication', '@id': FANFAN_ID, name: 'FanFan Cards', alternateName: '翻翻词卡', url: `${SITE_URL}/fanfan-cards/`, sameAs: [FANFAN_STORE_URL, 'https://github.com/CarGod/fanfan-cards'], author: { '@id': PERSON_ID } },
    { '@id': COUNCIL_ID },
    { '@id': VIDEO_ID },
    { '@id': LAYQ_ID },
    { '@type': 'WebSite', '@id': GPTPMT_ID, name: 'GPTPMT', url: GPTPMT_URL, sameAs: ['https://github.com/CarGod/gptpmt'], author: { '@id': PERSON_ID } }
  ],
  subjectOf: [
    { '@type': 'SoftwareSourceCode', name: 'LayQ Skill', codeRepository: layqSkillRepo, author: { '@id': PERSON_ID } },
    { '@type': 'SoftwareSourceCode', name: 'Promo Style Library', codeRepository: 'https://github.com/CarGod/promo-style-library', url: 'https://luffyliu.com/promo-style-library/', author: { '@id': PERSON_ID } },
    { '@type': 'SoftwareSourceCode', name: 'FanFan Cards', codeRepository: 'https://github.com/CarGod/fanfan-cards', author: { '@id': PERSON_ID } },
    { '@type': 'SoftwareSourceCode', name: 'Product Advisory Council', codeRepository: 'https://github.com/CarGod/product-advisory-council', author: { '@id': PERSON_ID } },
    { '@type': 'SoftwareSourceCode', name: 'Luffy Video Download Helper', codeRepository: 'https://github.com/CarGod/luffy-video-download-helper', author: { '@id': PERSON_ID } }
  ]
});

// Mirrors https://layq.dev/ (checked 2026-12-08): no ratings, publisher is the LayQ organisation.
const layqPricing = `${layqUrl}/en/pricing/`;
const monthly = (price) => ({ '@type': 'UnitPriceSpecification', price, priceCurrency: 'USD', unitCode: 'MON', billingDuration: 'P1M' });
export const LAYQ_LD = Object.freeze({
  '@type': 'SoftwareApplication',
  '@id': LAYQ_ID,
  name: 'LayQ',
  url: `${layqUrl}/en/`,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web, macOS, Windows, Linux',
  description: "LayQ is a design system for building with coding agents. You decide a product's layout, colours, interaction and motion; LayQ writes them as spec files and design tokens, and Claude Code, Codex, Cursor or Gemini CLI build against them with 230 React UI components, 58 blocks and 10 Next.js templates, connected through an MCP server or a Skill. Free, Pro $9/month, Ultra $19/month.",
  inLanguage: 'en',
  publisher: { '@id': `${layqUrl}/#org` },
  offers: [
    { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD', url: layqPricing },
    { '@type': 'Offer', name: 'Pro', price: '9', priceCurrency: 'USD', url: layqPricing, priceSpecification: monthly('9') },
    { '@type': 'Offer', name: 'Ultra', price: '19', priceCurrency: 'USD', url: layqPricing, priceSpecification: monthly('19') }
  ],
  author: { '@id': PERSON_ID },
  creator: { '@id': PERSON_ID }
});

// Content dates are calendar dates in Beijing/Singapore time (the RSS feed already uses +08:00).
export function isoDateTime(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date))) throw new Error(`Expected YYYY-MM-DD, got ${date}`);
  return `${date}T00:00:00+08:00`;
}
