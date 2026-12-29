import { Link, isRouteErrorResponse, useRouteError } from 'react-router';

export default function ErrorPage() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <section>
      <h1>{notFound ? 'Page not found' : 'Something went wrong'}</h1>
      <p>{isRouteErrorResponse(error) ? error.data : error?.message}</p>
      <Link to="/">← Back home</Link>
    </section>
  );
}
