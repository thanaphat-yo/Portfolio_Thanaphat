import {defineField, defineType} from 'sanity'

export const experienceType = defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    defineField({
      name: 'role',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'company',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'companyShort',
      type: 'string',
    }),
    defineField({
      name: 'status',
      type: 'string',
      options: {
        list: [
          {title: 'Current', value: 'Current'},
          {title: 'Completed', value: 'Completed'},
        ]
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'duration',
      type: 'string',
      description: 'e.g., Oct 2022 - Present',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
    }),
    defineField({
      name: 'achievements',
      title: 'Highlights / Achievements',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'skills',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'icon',
      type: 'string',
      description: 'Material symbols icon name (e.g. precision_manufacturing)',
    }),
    defineField({
      name: 'companyIcon',
      type: 'string',
      description: 'Material symbols icon name (e.g. terminal)',
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'badgeVariant',
      type: 'string',
      options: {
        list: [
          {title: 'Primary', value: 'primary'},
          {title: 'Secondary', value: 'secondary'},
        ]
      },
      initialValue: 'primary',
    }),
    defineField({
      name: 'isRightAligned',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
        name: 'order',
        type: 'number',
        description: 'Order in the timeline (lower is first)',
    }),
  ],
})
