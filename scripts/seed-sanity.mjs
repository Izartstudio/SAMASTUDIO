import { readFile } from 'node:fs/promises';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_WRITE_TOKEN;

if (!/^[a-z0-9]+$/.test(projectId ?? '') || !/^[a-z0-9_-]+$/.test(dataset) || !token) {
  throw new Error('Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and SANITY_WRITE_TOKEN.');
}

const api = `https://${projectId}.api.sanity.io/v2025-02-19`;

async function request(path, options = {}) {
  const response = await fetch(`${api}${path}`, {
    ...options,
    headers: { ...options.headers, Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error(`Sanity returned ${response.status}: ${await response.text()}`);
  return response.json();
}

const projects = JSON.parse(await readFile(new URL('../src/sanity/projects.json', import.meta.url), 'utf8'));
const stories = JSON.parse(await readFile(new URL('../src/sanity/project-story.json', import.meta.url), 'utf8'));
const query = encodeURIComponent('*[_type == "project"]{_id, "slug": slug.current, "hasStory": defined(transition) || count(coalesce(sections, [])) > 0}');
const { result: existing } = await request(`/data/query/${dataset}?perspective=raw&query=${query}`);
const mutations = [{ createIfNotExists: { _type: 'siteSettings', _id: 'siteSettings' } }];

async function upload({ url, alt }) {
  const filename = url.split('/').at(-1);
  const image = await readFile(new URL(`../public${url}`, import.meta.url));
  const { document } = await request(`/assets/images/${dataset}?filename=${filename}`, {
    method: 'POST',
    headers: { 'Content-Type': filename.endsWith('.png') ? 'image/png' : 'image/webp' },
    body: image,
  });
  return { _type: 'image', alt, asset: { _type: 'reference', _ref: document._id } };
}

async function importRoom({ image, secondaryImage, ...room }) {
  return {
    ...room,
    image: await upload(image),
    ...(secondaryImage ? { secondaryImage: await upload(secondaryImage) } : {}),
  };
}

async function importStory({ transition, sections, ...fields }) {
  return {
    ...fields,
    transition: {
      before: await importRoom(transition.before),
      after: await importRoom(transition.after),
    },
    sections: await Promise.all(sections.map(async section => ({
      _type: 'storySection',
      ...await importRoom(section),
    }))),
  };
}

for (const [index, project] of projects.entries()) {
  const id = `project.${project.slug}`;
  const matches = existing.filter(document =>
    document._id === id || document._id === `drafts.${id}` || document.slug === project.slug,
  );
  const story = stories[project.slug];
  if (matches.length) {
    // Preserve existing editorial work, including drafts and scheduled versions.
    if (story && !matches.some(document => document.hasStory)) {
      const fields = await importStory(story);
      for (const document of matches.filter(document => !document._id.startsWith('versions.'))) {
        mutations.push({ patch: { id: document._id, setIfMissing: fields } });
      }
    }
    continue;
  }

  mutations.push({
    createIfNotExists: {
      _id: id,
      _type: 'project',
      title: project.title,
      slug: { _type: 'slug', current: project.slug },
      displayOrder: (index + 1) * 10,
      hidden: false,
      cover: await upload({ url: `/projects/${project.slug}.webp`, alt: project.alt }),
      ...(project.description ? { description: project.description } : {}),
      ...(project.category ? { category: project.category } : {}),
      ...(story ? await importStory(story) : {}),
    },
  });
}

await request(`/data/mutate/${dataset}?visibility=sync`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ mutations }),
});
console.log(`Seed complete. ${mutations.length - 1} project mutations applied.`);
