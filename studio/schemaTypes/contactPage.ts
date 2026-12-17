import {defineType} from 'sanity'
import {pageHeader, section, text} from './fields'

const enquiry = (name: string, title: string) =>
  section(name, title, [text('title', 'Heading', {max: 40}), text('copy', 'Description', {rows: 3})])

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact',
  type: 'document',
  fields: [
    pageHeader,
    section(
      'enquiries',
      'Enquiry types',
      [
        enquiry('coaching', 'Coaching'),
        enquiry('sponsorship', 'Sponsorship and partnerships'),
        enquiry('media', 'Media'),
      ],
      'Other pages link straight to each of these, so they stay in this order.',
    ),
    text('emailLabel', 'Email heading', {max: 30, description: 'Shown above the contact email.'}),
  ],
  preview: {prepare: () => ({title: 'Contact'})},
})
