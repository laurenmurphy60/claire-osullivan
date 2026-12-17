import {defineType} from 'sanity'
import {link, list, pageHeader, section, text} from './fields'

export const careerPage = defineType({
  name: 'careerPage',
  title: 'Career',
  type: 'document',
  fields: [
    pageHeader,
    section(
      'experience',
      '"Professional experience" section',
      [
        text('eyebrow', 'Small label', {max: 40}),
        text('heading', 'Heading', {max: 60}),
        text('copy', 'Intro', {rows: 3}),
        list('regions', 'Countries', 'region', [text('name', 'Country', {max: 20}), text('detail', 'Teams and leagues')], {
          title: 'name',
          subtitle: 'detail',
        }),
        text('statsLabel', 'Numbers heading', {max: 40}),
        list('stats', 'Numbers', 'stat', [text('value', 'Number', {max: 8}), text('label', 'Label')], {
          title: 'value',
          subtitle: 'label',
        }),
      ],
      'Shown on the Career page, and on Home if switched on there.',
    ),
    section('timeline', 'Timeline', [
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      list(
        'items',
        'Teams',
        'timelineEntry',
        [
          text('start', 'From', {max: 12}),
          text('end', 'To', {max: 12, optional: true, description: 'e.g. "2024" or "Present".'}),
          text('place', 'Country'),
          text('title', 'Team'),
          text('copy', 'Notes', {rows: 2, optional: true}),
        ],
        {title: 'title', subtitle: 'start'},
        'Newest first.',
      ),
    ]),
    section('highlights', 'Highlights', [
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      list(
        'items',
        'Highlights',
        'highlight',
        [text('stat', 'Big text', {max: 8, description: 'e.g. "3×", "MVP".'}), text('title', 'Title'), text('detail', 'Detail')],
        {title: 'title', subtitle: 'stat'},
        'Most important first. The first one is blue.',
      ),
    ]),
    section('media', 'In the media', [
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      text('linkLabel', 'Link label', {max: 20, description: 'Shown on every card, e.g. "Open".'}),
      list(
        'items',
        'Articles, podcasts and videos',
        'mediaItem',
        [
          text('kind', 'Type', {max: 20, description: 'e.g. Article, Podcast, Video.'}),
          text('source', 'Source', {description: 'e.g. Nine.com.au.'}),
          text('date', 'Date', {optional: true}),
          text('title', 'Title'),
          text('copy', 'Summary', {rows: 3}),
          link('href', 'Link'),
        ],
        {title: 'title', subtitle: 'source'},
      ),
    ]),
  ],
  preview: {prepare: () => ({title: 'Career'})},
})
