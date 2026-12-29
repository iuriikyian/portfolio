# Where `import.meta.glob` comes from

`import.meta.glob` is not a JavaScript or browser function. Vite provides it, and it only works in code that Vite processes (dev server, build, or Vitest).

## How it works

- **`import.meta`** is standard JavaScript (ES2020). It's an object of information about the current module, such as `import.meta.url`.
- **`.glob`** is something Vite adds to that object. While compiling, Vite finds every `import.meta.glob(...)` call and replaces it with ordinary code before anything runs. So the call never actually happens in the browser.

In `src/lib/content.js` this call:

```js
const markdownFiles = import.meta.glob('/content/**/*.md', {
  query: '?raw',
  import: 'default',
});
```

is rewritten by Vite into roughly this:

```js
const markdownFiles = {
  '/content/home.md':  () => import('/content/home.md?raw').then(m => m.default),
  '/content/cv.md':    () => import('/content/cv.md?raw').then(m => m.default),
  '/content/projects/portfolio.md': () => import('/content/projects/portfolio.md?raw').then(m => m.default),
  // ...one entry per matching file
};
```

## What the options do

| Option | Effect |
|---|---|
| `query: '?raw'` | Vite loads the file as a plain text string. That's how the Markdown text gets in. |
| `query: '?url'` | Used for images. Vite gives back the image's final address, with a content hash in the file name in production. |
| `import: 'default'` | You get the value directly, not the whole module object. |
| `eager: true` | Used for the images. Everything is loaded up front instead of on demand. |
| no `eager` | Used for the Markdown files. Each file becomes a function that loads it when called, so each file is its own small chunk in the build output (`home-*.js`, `cv-*.js`, …), fetched only when a route loader asks for it. |

## What follows from this

- The file pattern must be written directly as text in the code. Vite reads it while building, so you can't put it in a variable.
- The list of files is fixed when you build. A new file in `content/` shows up after a dev-server reload or a rebuild, not on a live server.
- Running `content.js` with plain Node, without Vite, fails with "import.meta.glob is not a function".

## Documentation

https://vite.dev/guide/features#glob-import
