import {defineField, defineType} from 'sanity'

export const certificationType = defineType({
  name: 'certification',
  title: 'Certification',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'issuer',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'issued',
      type: 'string',
      description: 'e.g., Issued Oct 2023',
    }),
    defineField({
      name: 'expires',
      type: 'string',
    }),
    defineField({
      name: 'description',
      type: 'text',
    }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'icon',
      type: 'string',
      description: 'Material symbols icon name',
    }),
    defineField({
      name: 'isFeatured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'verifyId',
      type: 'string',
      description: 'e.g., ID: 829104',
    }),
    defineField({
      name: 'verifyLink',
      type: 'url',
    }),
    defineField({
      name: 'iconColor',
      type: 'string',
      description: 'Tailwind class for icon color (e.g. text-primary)',
    }),
    defineField({
        name: 'order',
        type: 'number',
        description: 'Order in the list (lower is first)',
    }),
  ],
})
