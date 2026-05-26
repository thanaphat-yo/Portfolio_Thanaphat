import {defineField, defineType} from 'sanity'

export const workshopType = defineType({
  name: 'workshop',
  title: 'Workshop & Training',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'provider',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'date',
      type: 'string',
      description: 'e.g., JAN 2024',
    }),
    defineField({
      name: 'description',
      type: 'text',
    }),
    defineField({
      name: 'icon',
      type: 'string',
      description: 'Material symbols icon name',
    }),
    defineField({
        name: 'order',
        type: 'number',
        description: 'Order in the list (lower is first)',
    }),
  ],
})
