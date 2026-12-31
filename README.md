# SAMA studio

Run `npm install` and `npm run dev` to open the homepage at http://localhost:3000. Run `npm run build` for a production build.

## Sanity Studio

Use Node 22.13 or newer. Run `npm ci`, then copy `.env.example` to `.env.local` and set the project ID and dataset for your Sanity project. In Sanity Manage, add `http://localhost:3000` and the deployed site origin under API → CORS origins, with credentials allowed. For a private dataset, set the server-only `SANITY_READ_TOKEN` using a Viewer token.

To load the eight starter projects into a fresh dataset, add a temporary Editor token as `SANITY_WRITE_TOKEN` in `.env.local`, run `npm run sanity:seed`, then remove the token from the file. The import preserves existing projects and can fill empty Twin Homes story fields. Only run the seed when you want to import or restore the starter projects.

Run `npm run dev`. Open `/studio` and sign in with a Sanity account that has access to the project. Under **Projects**, create and publish projects, edit their title, slug, cover, alt text and description, and use **Grid order** to place them. **Hide from website**, unpublish or delete a project to remove it from the live grid. **Site settings** controls the Work heading and shared contact and footer copy. The site periodically refreshes published data.

The public grid is at `/projects`. Before Sanity is configured, it displays the eight starter projects locally. Once configured, the grid reflects the dataset, including when it is empty. The starter covers were cropped from the supplied desktop mockup and can be replaced with original photography in Studio.

### Project details

Open a project in Studio to edit the hero, project type, location, year, introduction, pinned two-room transition, and ordered story sections. The hero defaults to the Work cover. A project with no transition or sections displays its available content in the same template. Choose a **Homepage showcase slot** to assign one of the four homepage project links. Seeded cards also match by starter project ID.

Twin Homes demonstrates the full sequence. The washroom images were taken from the supplied reference video. The study and dining images use retouched versions of the video stills with the prototype grid removed. Replace those images in Studio if the project has already been imported, or use the original project photography when available.
