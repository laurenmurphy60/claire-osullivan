import {defineArrayMember, defineField, type FieldDefinition} from 'sanity'

/*
 * Field builders, so every page is put together the same way.
 * Field names match the site's content types in src/content/types.ts.
 */

type TextOptions = {
  /** Multi-line box with this many rows. */
  rows?: number
  /** Character limit, so headlines can't break the layout. */
  max?: number
  optional?: boolean
  description?: string
}

export function text(name: string, title: string, options: TextOptions = {}) {
  const {rows, max, optional, description} = options
  return defineField({
    name,
    title,
    description,
    ...(rows ? {type: 'text' as const, rows} : {type: 'string' as const}),
    validation: (rule) => {
      let r = optional ? rule : rule.required()
      if (max) r = r.max(max)
      return r
    },
  })
}

export function link(name: string, title: string, options: {optional?: boolean; description?: string} = {}) {
  return defineField({
    name,
    title,
    type: 'url',
    description: options.description,
    validation: (rule) => (options.optional ? rule : rule.required()),
  })
}

export function toggle(name: string, title: string, description: string) {
  return defineField({name, title, description, type: 'boolean', initialValue: false})
}

/** Photo with crop, focus point and required alt text. */
export function photo(name: string, title: string, description = 'Leave empty to keep the current photo.') {
  return defineField({
    name,
    title,
    description,
    type: 'image',
    options: {hotspot: true},
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt text',
        type: 'string',
        description: 'Describe the photo for people using screen readers, e.g. "Claire pitching for the New York Heights".',
        validation: (rule) =>
          rule.custom((alt, context) => {
            const parent = context.parent as {asset?: unknown} | undefined
            return parent?.asset && !alt ? 'Add alt text for this photo' : true
          }),
      }),
    ],
  })
}

/** A collapsible group of fields: one section of a page. */
export function section(name: string, title: string, fields: FieldDefinition[], description?: string) {
  return defineField({
    name,
    title,
    description,
    type: 'object',
    options: {collapsible: true, collapsed: false},
    fields,
  })
}

/** A list Claire can add to, remove from and drag to reorder. */
export function list(
  name: string,
  title: string,
  itemType: string,
  fields: FieldDefinition[],
  preview: {title: string; subtitle?: string},
  description?: string,
) {
  return defineField({
    name,
    title,
    description,
    type: 'array',
    of: [defineArrayMember({type: 'object', name: itemType, fields, preview: {select: preview}})],
  })
}

/** Shared header for inner pages. */
export const pageHeader = section('header', 'Page header', [
  text('eyebrow', 'Small label', {max: 40, description: 'Also used as the browser tab title.'}),
  text('title', 'Headline', {max: 40, optional: true}),
  text('titleAccent', 'Highlighted words', {max: 40, description: 'Shown after the headline in blue.'}),
  text('intro', 'Intro', {rows: 3}),
  photo('image', 'Lead photo', 'Optional wide photo under the header. Leave empty for none.'),
])
