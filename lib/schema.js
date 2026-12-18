// Describes every section type: what the admin panel lets you edit, and its layout options.
// Field types: text, textarea, url, image, images, select, lines, list, number, color

export const BACKGROUNDS = [
  { value: 'white', label: 'White' },
  { value: 'tint', label: 'Brand tint' },
  { value: 'dark', label: 'Dark (brand ink)' },
  { value: 'accent', label: 'Accent colour' },
];
export const PADDINGS = [
  { value: 'compact', label: 'Compact' },
  { value: 'normal', label: 'Normal' },
  { value: 'spacious', label: 'Spacious' },
];
export const ALIGNS = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Centre' },
];

export const FONTS = [
  'Manrope', 'Poppins', 'Rubik', 'Outfit', 'Inter', 'Archivo', 'Montserrat', 'DM Sans',
  'Plus Jakarta Sans', 'Work Sans', 'Nunito Sans', 'Figtree', 'Lexend', 'Urbanist', 'Sora',
];

export const COMMON = [
  { key: 'anchor', label: 'Menu anchor (link id, e.g. range)', type: 'text' },
  { key: 'background', label: 'Background', type: 'select', options: BACKGROUNDS },
  { key: 'padding', label: 'Spacing', type: 'select', options: PADDINGS },
  { key: 'align', label: 'Heading alignment', type: 'select', options: ALIGNS },
  { key: 'inMenu', label: 'Show in top menu', type: 'select', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] },
  { key: 'menuLabel', label: 'Menu label', type: 'text' },
];

export const SECTION_TYPES = {
  hero: {
    label: 'Hero (top banner)',
    layouts: [
      { value: 'text-left', label: 'Text left, products right' },
      { value: 'text-right', label: 'Products left, text right' },
      { value: 'centered', label: 'Centred text, products below' },
      { value: 'text-only', label: 'Text only' },
    ],
    fields: [
      { key: 'tagline', label: 'Small line above the headline', type: 'text' },
      { key: 'title', label: 'Headline', type: 'textarea' },
      { key: 'arabic', label: 'Arabic line (optional)', type: 'text' },
      { key: 'lede', label: 'Intro text', type: 'textarea' },
      { key: 'primaryLabel', label: 'Main button text (goes to enquiry form)', type: 'text' },
      { key: 'secondaryLabel', label: 'Second button text', type: 'text' },
      { key: 'secondaryLink', label: 'Second button link', type: 'url' },
      { key: 'bannerDesktop', label: 'Banner image (desktop)', type: 'image' },
      { key: 'bannerMobile', label: 'Banner image (mobile)', type: 'image' },
      { key: 'bannerAlt', label: 'Banner image description (alt text)', type: 'text' },
      { key: 'imageHeight', label: 'Product shelf height (px)', type: 'number' },
      { key: 'images', label: 'Products on the shelf', type: 'list', itemLabel: 'Product', fields: [
        { key: 'src', label: 'Image', type: 'image' },
        { key: 'height', label: 'Height on shelf (%)', type: 'number' },
      ] },
    ],
    defaults: { tagline: 'Tagline', title: 'Headline', lede: 'Intro text', primaryLabel: 'Request trade pricing', secondaryLabel: 'Shop on Amazon', secondaryLink: '', bannerDesktop: '', bannerMobile: '', bannerAlt: '', images: [], imageHeight: 440 },
  },
  facts: {
    label: 'Key facts strip',
    layouts: [{ value: 'row', label: 'Row with dividers' }, { value: 'cards', label: 'Cards' }],
    fields: [
      { key: 'items', label: 'Facts', type: 'list', itemLabel: 'Fact', fields: [
        { key: 'value', label: 'Big text', type: 'text' },
        { key: 'label', label: 'Small text', type: 'text' },
      ] },
    ],
    defaults: { items: [{ value: '100%', label: 'Fact' }] },
  },
  categories: {
    label: 'Categories',
    layouts: [
      { value: 'tiles', label: 'Tile cards (2 per row, full image)' },
      { value: 'cards', label: 'Cards with image on top' },
      { value: 'row', label: 'Cards with image on the left' },
      { value: 'text', label: 'Text only' },
    ],
    fields: [
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'subtitle', label: 'Sub-heading', type: 'textarea' },
      { key: 'items', label: 'Categories', type: 'list', itemLabel: 'Category', fields: [
        { key: 'name', label: 'Name', type: 'text' },
        { key: 'desc', label: 'Description', type: 'textarea' },
        { key: 'image', label: 'Image', type: 'image' },
        { key: 'link', label: 'Link (optional)', type: 'url' },
      ] },
    ],
    defaults: { title: 'Categories', subtitle: '', items: [] },
  },
  products: {
    label: 'Product range',
    layouts: [
      { value: '4', label: '4 per row' },
      { value: '3', label: '3 per row' },
      { value: '5', label: '5 per row' },
      { value: '2', label: '2 per row' },
    ],
    fields: [
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'subtitle', label: 'Sub-heading', type: 'textarea' },
      { key: 'linkLabel', label: 'Card link text', type: 'text' },
      { key: 'cardStyle', label: 'Card style', type: 'select', options: [{ value: 'plain', label: 'Plain white' }, { value: 'bordered', label: 'Bordered' }] },
      { key: 'items', label: 'Products', type: 'list', itemLabel: 'Product', fields: [
        { key: 'name', label: 'Name', type: 'text' },
        { key: 'size', label: 'Size / pack', type: 'text' },
        { key: 'code', label: 'Code (optional)', type: 'text' },
        { key: 'image', label: 'Image', type: 'image' },
        { key: 'link', label: 'Link (Amazon or other)', type: 'url' },
      ] },
      { key: 'note', label: 'Small note under the grid', type: 'textarea' },
    ],
    defaults: { title: 'The range', subtitle: '', linkLabel: 'View on Amazon', cardStyle: 'plain', items: [], note: '' },
  },
  about: {
    label: 'About story & values',
    layouts: [{ value: 'story', label: 'Story card + 4 values' }],
    fields: [
      { key: 'tagline', label: 'Small line above heading', type: 'text' },
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'body', label: 'Story text', type: 'textarea' },
      { key: 'image', label: 'Story image', type: 'image' },
      { key: 'imageAlt', label: 'Story image description (alt text)', type: 'text' },
      { key: 'buttonLabel', label: 'Button text', type: 'text' },
      { key: 'buttonLink', label: 'Button link', type: 'text' },
      { key: 'values', label: 'Value pillars', type: 'list', itemLabel: 'Value', fields: [
        { key: 'icon', label: 'Icon', type: 'select', options: [
          { value: 'cotton', label: 'Cotton' },
          { value: 'heart', label: 'Heart' },
          { value: 'shield', label: 'Shield' },
          { value: 'family', label: 'Family' },
        ] },
        { key: 'title', label: 'Heading', type: 'text' },
        { key: 'text', label: 'Text', type: 'text' },
      ] },
    ],
    defaults: { tagline: 'About Pure n Beyond', title: 'Pure n Beyond: soft care, every day', body: '', image: '', imageAlt: '', buttonLabel: 'Shop the range', buttonLink: '#range', values: [] },
  },
  lists: {
    label: 'Two lists (e.g. who we supply / what you get)',
    layouts: [{ value: 'two-column', label: 'Two columns' }, { value: 'stacked', label: 'Stacked' }],
    fields: [
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'subtitle', label: 'Sub-heading', type: 'textarea' },
      { key: 'leftTitle', label: 'Left list heading', type: 'text' },
      { key: 'leftItems', label: 'Left list', type: 'list', itemLabel: 'Item', fields: [
        { key: 'title', label: 'Title', type: 'text' }, { key: 'text', label: 'Text', type: 'text' },
      ] },
      { key: 'rightTitle', label: 'Right list heading', type: 'text' },
      { key: 'rightItems', label: 'Right list', type: 'list', itemLabel: 'Item', fields: [
        { key: 'title', label: 'Title', type: 'text' }, { key: 'text', label: 'Text', type: 'text' },
      ] },
    ],
    defaults: { title: 'Heading', subtitle: '', leftTitle: 'Left', leftItems: [], rightTitle: 'Right', rightItems: [] },
  },
  text: {
    label: 'Text block (about / story)',
    layouts: [{ value: 'with-side', label: 'Text with side facts' }, { value: 'single', label: 'Single column' }],
    fields: [
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'body', label: 'Text (blank line = new paragraph)', type: 'textarea', rows: 8 },
      { key: 'side', label: 'Side facts', type: 'list', itemLabel: 'Fact', fields: [
        { key: 'label', label: 'Label', type: 'text' }, { key: 'value', label: 'Value', type: 'text' },
      ] },
    ],
    defaults: { title: 'About', body: '', side: [] },
  },
  table: {
    label: 'Product code table',
    layouts: [{ value: 'striped', label: 'Striped rows' }],
    fields: [
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'subtitle', label: 'Sub-heading', type: 'textarea' },
      { key: 'rows', label: 'Rows', type: 'list', itemLabel: 'Row', fields: [
        { key: 'code', label: 'Code', type: 'text' }, { key: 'name', label: 'Product', type: 'text' },
        { key: 'variant', label: 'Variant', type: 'text' }, { key: 'size', label: 'Size', type: 'text' },
      ] },
    ],
    defaults: { title: 'Product codes', subtitle: '', rows: [] },
  },
  enquiry: {
    label: 'Trade enquiry form',
    layouts: [{ value: 'split', label: 'Text left, form right' }, { value: 'stacked', label: 'Form below text' }],
    fields: [
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'subtitle', label: 'Sub-heading', type: 'textarea' },
      { key: 'businessTypes', label: 'Business type options (one per line)', type: 'lines' },
      { key: 'productOptions', label: 'Product options (one per line)', type: 'lines' },
      { key: 'volumeUnit', label: 'Volume unit (cartons, drums, cases)', type: 'text' },
      { key: 'buttonLabel', label: 'Send button text', type: 'text' },
      { key: 'successText', label: 'Message after sending', type: 'text' },
    ],
    defaults: { title: 'Get trade pricing', subtitle: '', businessTypes: ['Retailer', 'Distributor', 'Other'], productOptions: [], volumeUnit: 'cartons', buttonLabel: 'Send inquiry', successText: 'Thank you. We will be in touch soon.' },
  },
  cta: {
    label: 'Call to action banner',
    layouts: [{ value: 'boxed', label: 'Boxed' }, { value: 'band', label: 'Full-width band' }],
    fields: [
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'subtitle', label: 'Text', type: 'textarea' },
      { key: 'buttonLabel', label: 'Button text', type: 'text' },
      { key: 'buttonLink', label: 'Button link', type: 'url' },
    ],
    defaults: { title: 'Buying for home?', subtitle: '', buttonLabel: 'Visit the Amazon store', buttonLink: '' },
  },
};

export const SITE_FIELDS = {
  brandFields: [
    { key: 'name', label: 'Brand name', type: 'text' },
    { key: 'logo', label: 'Logo', type: 'image' },
    { key: 'logoHeight', label: 'Logo height (px)', type: 'number' },
    { key: 'amazonStore', label: 'Amazon store link', type: 'url' },
  ],
  theme: [
    { key: 'accent', label: 'Accent colour (buttons, links)', type: 'color' },
    { key: 'accentDark', label: 'Accent hover colour', type: 'color' },
    { key: 'tint', label: 'Tint background', type: 'color' },
    { key: 'ink', label: 'Headings and dark sections', type: 'color' },
    { key: 'body', label: 'Body text', type: 'color' },
    { key: 'font', label: 'Font', type: 'select', options: FONTS.map((f) => ({ value: f, label: f })) },
    { key: 'headingWeight', label: 'Heading weight', type: 'select', options: [{ value: '500', label: 'Medium' }, { value: '600', label: 'Semi-bold' }, { value: '700', label: 'Bold' }] },
    { key: 'radius', label: 'Card corner radius (px)', type: 'number' },
    { key: 'buttonShape', label: 'Button shape', type: 'select', options: [{ value: 'pill', label: 'Pill' }, { value: 'rounded', label: 'Rounded' }, { value: 'square', label: 'Square' }] },
    { key: 'maxWidth', label: 'Content width (px)', type: 'number' },
  ],
  contact: [
    { key: 'whatsapp', label: 'WhatsApp number (digits only, with country code)', type: 'text' },
    { key: 'whatsappDisplay', label: 'WhatsApp number as shown', type: 'text' },
    { key: 'email', label: 'Email (optional)', type: 'text' },
    { key: 'deliveryNote', label: 'Delivery line', type: 'text' },
  ],
  seo: [
    { key: 'title', label: 'Browser / Google title', type: 'text' },
    { key: 'description', label: 'Google description', type: 'textarea' },
    { key: 'shareImage', label: 'Share image (WhatsApp / social preview)', type: 'image' },
  ],
  nav: [
    { key: 'show', label: 'Show top menu', type: 'select', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] },
    { key: 'sticky', label: 'Menu stays on screen when scrolling', type: 'select', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] },
    { key: 'cta', label: 'Menu button text', type: 'text' },
    { key: 'amazonLabel', label: 'Amazon menu link text (blank to hide)', type: 'text' },
  ],
  footer: [
    { key: 'text', label: 'Footer line', type: 'text' },
    { key: 'showAmazon', label: 'Show Amazon link', type: 'select', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] },
  ],
};

export function newSection(type) {
  const def = SECTION_TYPES[type];
  return {
    id: `${type}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    visible: true,
    layout: def.layouts[0].value,
    background: 'white',
    padding: 'normal',
    align: 'left',
    inMenu: 'no',
    ...structuredClone(def.defaults),
  };
}
