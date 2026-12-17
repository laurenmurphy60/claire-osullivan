import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {pages, schemaTypes, singletonTypes} from './schemaTypes'

const projectId = '977sgffl'
const dataset = 'production'

export default defineConfig({
  name: 'default',
  title: "Claire O'Sullivan",
  projectId,
  dataset,

  plugins: [
    structureTool({
      // Sidebar: one entry per page of the website, then site-wide settings.
      structure: (S) =>
        S.list()
          .title('Website')
          .items([
            ...pages.map((page) =>
              S.listItem()
                .title(page.title)
                .id(page.id)
                .child(S.document().schemaType(page.id).documentId(page.id).title(page.title)),
            ),
            S.divider(),
            S.listItem()
              .title('Site settings')
              .id('settings')
              .child(S.document().schemaType('settings').documentId('settings').title('Site settings')),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
    // Pages exist once each: hide them from "Create new".
    templates: (templates) => templates.filter(({schemaType}) => !singletonTypes.has(schemaType)),
  },

  document: {
    // Pages can be published and reverted, but not duplicated or deleted.
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
})
