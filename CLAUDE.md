# Personal Portfolio

Client-side SPA (PWA) to present personal portfolio as blog posts, lists of links, regerences at Web-apps and GitHub projects.

## Implementation technology

- vite (version 6+)
- ReactJS with router (version 19+)
- CSS as css modules
- Markdown as content markup, loaded from separate files

## Project Structure

- standard ReactJS project
- navigation between pages through routes with loading content by loaders

## Content structure

- Home page with photo and short description and navigation to different content parts: projects, experience, CV, usefull links
- Content is kept in content/ folder as Markdown files, which are loaded by route loaders.
- Images also kept in content/images subfolder.
