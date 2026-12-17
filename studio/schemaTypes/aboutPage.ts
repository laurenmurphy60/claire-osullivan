import {defineArrayMember, defineField, defineType} from 'sanity'
import {list, pageHeader, photo, section, text, toggle} from './fields'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About',
  type: 'document',
  fields: [
    toggle(
      'visible',
      'Show this page',
      'Adds About to the menu and lets Google list it. Leave off until the copy is ready.',
    ),
    pageHeader,
    photo('portrait', 'Portrait photo'),
    section('story', 'Story', [
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      defineField({
        name: 'paragraphs',
        title: 'Paragraphs',
        description: 'The first paragraph is shown larger.',
        type: 'array',
        of: [defineArrayMember({type: 'text', rows: 4})],
      }),
      text('cta', 'Button', {max: 30, description: 'Links to the Career page.'}),
    ]),
    section('values', 'What matters', [
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      list('items', 'Values', 'value', [text('title', 'Title', {max: 30}), text('copy', 'Description', {rows: 3})], {
        title: 'title',
        subtitle: 'copy',
      }),
    ]),
  ],
  preview: {prepare: () => ({title: 'About'})},
})
