import { defineArrayMember, defineField, defineType } from 'sanity';

function storyImage(name: string, title: string, required = false) {
  return defineField({
    name, title, type: 'image', options: { hotspot: true },
    validation: rule => required ? rule.required().assetRequired() : rule.assetRequired(),
    fields: [defineField({ name: 'alt', type: 'string', title: 'Alternative text', validation: rule => rule.required() })],
  });
}

function storyRoomFields() {
  return [
    defineField({ name: 'title', type: 'string', validation: rule => rule.required() }),
    defineField({ name: 'label', type: 'string', description: 'Short caption above the description.' }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    storyImage('image', 'Image', true),
  ];
}

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  orderings: [{ name: 'displayOrder', title: 'Grid order', by: [{ field: 'displayOrder', direction: 'asc' }] }],
  fields: [
    defineField({ name: 'title', type: 'string', validation: rule => rule.required() }),
    defineField({
      name: 'slug', type: 'slug', options: { source: 'title' },
      validation: rule => rule.required().custom(value => !value?.current || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value.current) || 'Use lowercase letters, numbers and hyphens.'),
    }),
    defineField({
      name: 'displayOrder', type: 'number', title: 'Grid order',
      description: 'Lower numbers appear first. Equal numbers are sorted by title.',
      initialValue: 100,
      validation: rule => rule.required().integer().min(0),
    }),
    defineField({ name: 'hidden', type: 'boolean', title: 'Hide from website', initialValue: false }),
    defineField({
      name: 'cover', type: 'image', title: 'Cover image', options: { hotspot: true },
      validation: rule => rule.required().assetRequired(),
      fields: [defineField({ name: 'alt', type: 'string', title: 'Alternative text', validation: rule => rule.required() })],
    }),
    defineField({ name: 'description', type: 'text', rows: 5 }),
    defineField({
      name: 'homepageFeature', title: 'Homepage showcase slot', type: 'string',
      description: 'Choose the homepage card that links to this project.',
      options: { list: [
        { title: 'Earthy Extent', value: 'earthy-extent' },
        { title: 'Twin Homes', value: 'twin-homes' },
        { title: 'House of Ruya', value: 'house-of-ruya' },
        { title: 'Kashi Nivas', value: 'kashi-nivas' },
      ] },
    }),
    defineField({ name: 'category', title: 'Project type', type: 'string' }),
    defineField({ name: 'location', type: 'string' }),
    defineField({ name: 'year', type: 'string' }),
    defineField({ name: 'introduction', title: 'Story introduction', type: 'text', rows: 3 }),
    storyImage('heroImage', 'Detail page hero'),
    defineField({
      name: 'transition', title: 'Pinned diagonal transition', type: 'object',
      description: 'Scroll reveals the second room from the bottom up. Leave this empty to skip the transition.',
      fields: [
        defineField({ name: 'before', title: 'First room', type: 'object', fields: storyRoomFields(), validation: rule => rule.required() }),
        defineField({ name: 'after', title: 'Second room', type: 'object', fields: storyRoomFields(), validation: rule => rule.required() }),
      ],
    }),
    defineField({
      name: 'sections', title: 'Story sections', type: 'array',
      description: 'Add or drag sections to arrange the rest of the project story.',
      of: [defineArrayMember({
        name: 'storySection', title: 'Story section', type: 'object',
        fields: [
          defineField({
            name: 'layout', type: 'string', initialValue: 'full', validation: rule => rule.required(),
            options: { list: [{ title: 'Staggered details', value: 'staggered' }, { title: 'Full-width image', value: 'full' }, { title: 'Paired images', value: 'pair' }] },
          }),
          ...storyRoomFields(),
          storyImage('secondaryImage', 'Second image'),
        ],
        preview: { select: { title: 'title', subtitle: 'layout', media: 'image' } },
      })],
    }),
  ],
  preview: {
    select: { title: 'title', order: 'displayOrder', media: 'cover', hidden: 'hidden' },
    prepare: ({ title, order, media, hidden }) => ({ title, media, subtitle: hidden ? 'Hidden' : `Grid order ${order ?? 100}` }),
  },
});

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({ name: 'workHeading', title: 'Work page heading', type: 'string', initialValue: 'work.' }),
    defineField({ name: 'email', type: 'email' }),
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'location', type: 'string' }),
    defineField({ name: 'footerQuestion', type: 'string' }),
    defineField({ name: 'footerInvitation', type: 'string' }),
    defineField({ name: 'footerNote', type: 'text', rows: 3 }),
  ],
});
