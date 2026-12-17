import {defineField, defineType} from 'sanity'
import {link, section, text} from './fields'

export const settings = defineType({
  name: 'settings',
  title: 'Site settings',
  type: 'document',
  fields: [
    text('name', 'Name', {max: 60, description: 'Used in the browser tab, Google results and the footer.'}),
    text('titleSuffix', 'Home page search title', {
      description: 'Shown after the name in Google and the browser tab, e.g. "Professional Baseball Player".',
    }),
    text('description', 'Search description', {rows: 3, description: 'The summary under the site in Google results.'}),
    section('instagram', 'Instagram', [text('handle', 'Handle'), link('url', 'Profile link')]),
    defineField({
      name: 'contactEmail',
      title: 'Contact email',
      type: 'string',
      description: 'Where enquiries go. Shown on the Contact page.',
      validation: (rule) => rule.required().email(),
    }),
    section('nav', 'Menu labels', [
      text('home', 'Home', {max: 20}),
      text('about', 'About', {max: 20}),
      text('career', 'Career', {max: 20}),
      text('coaching', 'Coaching', {max: 20}),
      text('sponsorship', 'Sponsorship', {max: 20}),
      text('contact', 'Contact', {max: 20}),
    ]),
    text('headerCta', 'Menu button', {max: 24, description: 'The button at the top right, e.g. "Get in touch".'}),
    section('footer', 'Footer', [
      text('tagline', 'Tagline'),
      text('exploreLabel', '"Explore" heading', {max: 24}),
      text('enquiriesLabel', '"Enquiries" heading', {max: 24}),
      text('socialLabel', '"Social" heading', {max: 24}),
      text('coachingLink', 'Coaching enquiries link', {max: 40}),
      text('sponsorshipLink', 'Sponsorship enquiries link', {max: 40}),
      text('mediaLink', 'Media link', {max: 40}),
      text('contactLink', 'Contact link', {max: 40}),
      text('rights', 'Copyright line', {description: 'Shown after "© year name."'}),
    ]),
    section('notFound', 'Page not found (404)', [
      text('script', 'Handwritten line'),
      text('title', 'Headline', {max: 40}),
      text('titleAccent', 'Highlighted words', {max: 40}),
      text('button', 'Button', {max: 24}),
    ]),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
