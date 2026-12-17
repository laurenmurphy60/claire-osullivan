import {defineArrayMember, defineField, defineType} from 'sanity'
import {list, pageHeader, photo, section, text} from './fields'

export const coachingPage = defineType({
  name: 'coachingPage',
  title: 'Coaching',
  type: 'document',
  fields: [
    pageHeader,
    section('formats', 'Session types', [
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      list('items', 'Session types', 'sessionFormat', [text('title', 'Title', {max: 20}), text('copy', 'Description', {rows: 3})], {
        title: 'title',
        subtitle: 'copy',
      }),
      text('cta', 'Button', {max: 30, description: 'Links to coaching enquiries.'}),
    ]),
    section(
      'teaser',
      'Coaching section',
      [
        text('eyebrow', 'Small label', {max: 40}),
        text('heading', 'Heading', {
          max: 60,
          description: 'Each sentence goes on its own line and the last one is blue, e.g. "Specialised. Personal. Results-driven."',
        }),
        text('copy', 'Intro', {rows: 3}),
        photo('image', 'Photo (portrait)'),
        list(
          'disciplines',
          'Disciplines',
          'discipline',
          [text('name', 'Name', {max: 20}), text('copy', 'Description', {rows: 2})],
          {title: 'name', subtitle: 'copy'},
          'Numbered automatically.',
        ),
        defineField({
          name: 'pillars',
          title: 'Focus areas',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
        }),
        text('cta', 'Button', {max: 30, description: 'Links to coaching enquiries.'}),
      ],
      'Shown on Home and at the bottom of the Coaching page.',
    ),
  ],
  preview: {prepare: () => ({title: 'Coaching'})},
})
