'use client';

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { apiVersion, dataset, projectId } from './src/sanity/env';
import { project, siteSettings } from './src/sanity/schema';

export default defineConfig({
  name: 'sama',
  title: 'SAMA studio',
  basePath: '/studio',
  projectId: projectId!,
  dataset,
  plugins: [structureTool({
    structure: S => S.list().title('Website').items([
      S.documentTypeListItem('project').title('Projects').child(
        S.documentTypeList('project').title('Projects').apiVersion(apiVersion)
          .defaultOrdering([{ field: 'displayOrder', direction: 'asc' }, { field: 'title', direction: 'asc' }]),
      ),
      S.listItem().id('siteSettings').title('Site settings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
    ]),
  })],
  schema: {
    types: [project, siteSettings],
    templates: templates => templates.filter(template => template.schemaType !== 'siteSettings'),
  },
  document: {
    actions: (actions, context) => context.schemaType === 'siteSettings'
      ? actions.filter(({ action }) => action === 'publish' || action === 'discardChanges' || action === 'restore')
      : actions,
  },
});
