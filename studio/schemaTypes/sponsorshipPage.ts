import {defineType} from 'sanity'
import {link, list, pageHeader, photo, section, text} from './fields'

export const sponsorshipPage = defineType({
  name: 'sponsorshipPage',
  title: 'Sponsorship',
  type: 'document',
  fields: [
    pageHeader,
    section('why', 'Why partner', [
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      text('copy', 'Intro', {rows: 4}),
      list('proof', 'Numbers', 'proofPoint', [text('stat', 'Big text', {max: 8}), text('label', 'Label')], {
        title: 'stat',
        subtitle: 'label',
      }),
    ]),
    section('ways', 'Ways to partner', [
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      list('items', 'Options', 'partnershipOption', [text('title', 'Title'), text('copy', 'Description', {rows: 3})], {
        title: 'title',
        subtitle: 'copy',
      }),
    ]),
    section('supporters', 'Current sponsors', [
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      text('copy', 'Thank-you line', {rows: 2}),
      list(
        'items',
        'Sponsors',
        'supporter',
        [
          text('name', 'Name'),
          link('href', 'Website', {optional: true}),
          photo('logo', 'Logo', 'Optional. Without a logo, the name is shown as text.'),
        ],
        {title: 'name', subtitle: 'href'},
        'The section is hidden when there are no sponsors.',
      ),
    ]),
    section('enquiry', 'Enquiry', [
      text('eyebrow', 'Small label', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      text('copy', 'Intro', {rows: 3}),
      text('cta', 'Button', {max: 40}),
      text('subject', 'Email subject', {description: 'Pre-filled when someone clicks the button.'}),
    ]),
  ],
  preview: {prepare: () => ({title: 'Sponsorship'})},
})
