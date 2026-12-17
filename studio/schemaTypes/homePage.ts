import {defineArrayMember, defineField, defineType} from 'sanity'
import {list, photo, section, text, toggle} from './fields'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home',
  type: 'document',
  fields: [
    section('hero', 'Hero', [
      text('eyebrow', 'Small label', {max: 40}),
      text('firstName', 'First name', {max: 20, description: 'Also used in the logo.'}),
      text('lastName', 'Last name', {max: 20, description: 'Also used in the logo.'}),
      text('tagline', 'Tagline', {max: 40, description: 'Also shown at the bottom of every page.'}),
      text('copy', 'Intro', {rows: 3}),
      text('ctaLabel', 'Button', {max: 30, description: 'Links to coaching enquiries.'}),
      photo('image', 'Hero photo'),
    ]),
    toggle(
      'showExperience',
      'Show "Professional experience" on Home',
      'The section itself is edited on the Career page.',
    ),
    section('wideImage', 'Full-width photo', [
      toggle('show', 'Show on Home', 'A full-width photo between the hero and coaching sections.'),
      photo('image', 'Photo'),
    ]),
    section('nextUp', '"On deck" section', [
      toggle('show', 'Show on Home', 'Upcoming competitions, featured media and announcements.'),
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      list(
        'items',
        'Cards',
        'nextUpItem',
        [
          text('kind', 'Type', {max: 30, description: 'e.g. "Upcoming competition".'}),
          text('title', 'Title'),
          text('meta', 'Date and place', {optional: true}),
          text('copy', 'Description', {rows: 3}),
          text('href', 'Link', {
            description: 'A page on this site, like /career, or a full web address.',
          }),
          photo('image', 'Photo', 'Leave empty for a blank frame.'),
        ],
        {title: 'title', subtitle: 'kind'},
        'The first card is shown large.',
      ),
    ]),
    section('social', 'Instagram section', [
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      text('copy', 'Intro', {rows: 3}),
      text('cta', 'Button', {max: 30}),
      defineField({
        name: 'posts',
        title: 'Posts',
        description:
          'Links to public Instagram posts. On the post: Share › Copy link, then delete everything from "?" onwards.',
        type: 'array',
        of: [defineArrayMember({type: 'url'})],
      }),
    ]),
  ],
  preview: {prepare: () => ({title: 'Home'})},
})
