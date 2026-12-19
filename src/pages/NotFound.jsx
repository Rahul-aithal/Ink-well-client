import { Link, useRouteError } from "react-router-dom";
import { useDocumentTitle } from "../lib/useDocumentTitle";

function NotFound() {
  const error = useRouteError();
  const crashed = error && error.status !== 404;
  useDocumentTitle(crashed ? "Something went wrong" : "Page not found");

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">{crashed ? "Error" : "404"}</p>
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
        {crashed ? "Something went wrong" : "This page doesn't exist"}
      </h1>
      <p className="max-w-md text-zinc-600 dark:text-zinc-400">
        {crashed
          ? "Try reloading the page. If it keeps happening, let us know."
          : "The link may be broken, or the page may have moved."}
      </p>
      <Link
        to="/"
        className="mt-2 inline-flex h-10 items-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Go home
      </Link>
    </div>
  );
}

export default NotFound;
