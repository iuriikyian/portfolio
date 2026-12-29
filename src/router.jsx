import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout.jsx';
import ErrorPage from './pages/ErrorPage.jsx';
import Home, { homeLoader } from './pages/Home.jsx';
import MarkdownPage, { documentLoader } from './pages/MarkdownPage.jsx';
import Projects, { projectsLoader } from './pages/Projects.jsx';
import ProjectDetail, { projectLoader } from './pages/ProjectDetail.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <Home />, loader: homeLoader },
          { path: 'projects', element: <Projects />, loader: projectsLoader },
          { path: 'projects/:slug', element: <ProjectDetail />, loader: projectLoader },
          { path: 'experience', element: <MarkdownPage />, loader: documentLoader('experience') },
          { path: 'cv', element: <MarkdownPage />, loader: documentLoader('cv') },
          { path: 'links', element: <MarkdownPage />, loader: documentLoader('links') },
          {
            path: '*',
            loader: () => {
              throw new Response('The page you are looking for does not exist.', { status: 404 });
            },
          },
        ],
      },
    ],
  },
], { basename: import.meta.env.BASE_URL });
