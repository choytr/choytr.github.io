# choytr.github.io

This is my portfolio. It's an [Astro](https://astro.build) project.

## Dev

First, you need Node.js installed: at least v22.23.4. I use v24. I recommend installing [nvm](https://github.com/nvm-sh/nvm) and running `nvm use` to use the version in this repo's `.nvmrc`.

Then you can install dependencies and start a dev server at http://localhost:4321:

```
npm install
npm run dev
```

To lint and format your code:

```
npm run lint
npm run prettier
```

Build and preview the site:

```
npm run build
npm run preview
```

### CI and deployment

The site is deployed to [GitHub Pages](https://docs.github.com/en/pages) on every push to `main`. The workflow that deploys it runs `npm run build`, which runs `astro check && astro build`. This type-checks the whole project and fails the build if it finds errors, so it's important to try `npm run build` before committing, or at least before pushing to main.

## Updating content

There are three types of content that show up on the site:

- `src/content/pages` is for generic, standalone pages.
- `src/content/projects` is how you define the projects to show up in the site's list of projects. Optionally, you can also write posts for each project (see below).
- `src/data/experiences.yaml` defines the experiences that show up on the home page.

### Types

All content is parsed in `src/content.config.ts` with [Zod](https://zod.dev), and mostly uses standard Zod types. There is one custom type:

<!-- prettier-ignore -->
```ts
type Timeframe = number | {
  start: number;
  end: number | "present";
}
```

This expresses either one year or a range of years. Years use `number` for now, but a refactor to use JavaScript's `Date` instead is planned.

## Pages

To add a new standalone page, add a new `.md` file in `src/content/pages` and write your content in it. Each page's frontmatter must follow the following structure:

| Field       | Description                    |    Type     | Required |
| :---------- | :----------------------------- | :---------: | :------: |
| title       | The title of the page.         |  `string`   |   yes    |
| description | A description for the page.    |  `string`   |    no    |
| timeframe   | A date to display on the page. | `Timeframe` |    no    |

For example, `src/content/pages/about.md`:

<!-- prettier-ignore -->
```yaml
---
title: About
---

This is my about page.
...
```

Some file names are reserved: for example `home.md` holds the home page's content and doesn't become its own route. Should these dedicated pages be deleted, the build will fail. You can find them in the array `DEDICATED_PAGES` in `src/consts.ts`.

Files here will become a new page and route. For example, `pages/about.md` becomes route `/about`. Files that start with `_` are ignored.

## Projects

To add a new project entry, create a new markdown file with the following frontmatter structure:

| Field       | Description                                              |          Type           | Required |
| :---------- | :------------------------------------------------------- | :---------------------: | :------: |
| name        | The project's name.                                      |        `string`         |   yes    |
| description | A description for the project.                           |        `string`         |    no    |
| timeframe   | What period of time you worked on it.                    | `number` or `Timeframe` |   yes    |
| post        | Whether to create a dedicated post page for the project. |        `boolean`        |    no    |
| link        | A valid URL related to the project.                      |          `url`          |    no    |
| featured    | If `true`, its entry will show on the home page's list.  |        `boolean`        |    no    |

For example, `src/content/projects/my-project.md`:

<!-- prettier-ignore -->
```yaml
---
name: My project
description: How I made my cool project.
timeframe: 2021
post: true
featured: true
---

This post is about how I made my super awesome project.
...
```

Next, edit the array `PROJECTS_ORDER` in `src/consts.ts` to specify the order your project will show up on the site. Each project's .md file must have its file name defined here, without the file extension. The build will fail if it finds a file that isn't accounted for in the array.

If `post` is set to true, the project's entry will link to the project post's page, with route `/projects/<file-name>`. For example, `projects/my-project.md` becomes route `/projects/my-project`. If set to false, it will link to `link` instead, or nothing if `link` is not provided. Files that start with `_` are ignored.

## Experiences

To add an entry for your work experience, edit `src/data/experiences.yaml`. Each entry should be keyed by a unique ID:

| Field     | Description                 |          Type           | Required |
| :-------- | :-------------------------- | :---------------------: | :------: |
| name      | The organization's name.    |        `string`         |   yes    |
| role      | Your role there.            |        `string`         |   yes    |
| timeframe | When you worked there.      | `number` or `Timeframe` |   yes    |
| link      | A URL for the organization. |          `url`          |    no    |

For example:

```yaml
google-internship:
  name: Google
  role: Intern
  link: https://google.com
  timeframe:
    start: 2022
    end: 2023
```

Experiences appear **in the order they are written** in `experiences.yaml`.

## Site title and description

The site's name and default description are set in `src/consts.ts`:

- `SITE_TITLE` is the wordmark in the header and the end of every page's `<title>`. A page that provides a title gets `<page title> | <SITE_TITLE>`, e.g. `About | Truman Choy`. The home page's `<title>` is just `SITE_TITLE`.
- `SITE_DESCRIPTION` is the meta description for any page that doesn't set its own `description`.

## Notes

- UI-facing strings written in `experiences.yaml` and frontmatter will **not** get markdown processing (e.g. straight apostrophes will not be converted to curly ones). Only markdown content in `.md` files will get markdown processing.
