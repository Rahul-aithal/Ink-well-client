import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-zinc-500 dark:text-zinc-400 sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} InkWell. Stories written together.</p>
        <div className="flex gap-4">
          <Link to="/about-us" className="hover:text-zinc-900 dark:hover:text-white">About</Link>
          <Link to="/contact-us" className="hover:text-zinc-900 dark:hover:text-white">Contact</Link>
          <Link to="/new-upadates" className="hover:text-zinc-900 dark:hover:text-white">What&apos;s new</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
