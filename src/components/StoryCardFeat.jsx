import PropTypes from "prop-types";
import { useNavigate } from "react-router";

// Shown when a story has no thumbnail or it fails to load.
export function StoryImage({ src, alt, className = "" }) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-zinc-200 to-zinc-100 text-zinc-400 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-600 ${className}`}
        aria-hidden="true"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-10 w-10">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
        </svg>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`object-cover ${className}`}
      onError={(e) => {
        e.currentTarget.style.visibility = "hidden";
      }}
    />
  );
}

StoryImage.propTypes = { src: PropTypes.string, alt: PropTypes.string, className: PropTypes.string };

function StoryCardFeat({ id, title, avatar, description, genre }) {
  const navigate = useNavigate();
  const open = () => navigate("/view-story", { state: { storyId: id } });
  return (
    <article
      role="link"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open())}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-800 dark:bg-zinc-900"
    >
      <StoryImage src={avatar} alt={title} className="aspect-[16/9] w-full bg-zinc-100 dark:bg-zinc-800" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        {genre && (
          <span className="w-fit rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {genre}
          </span>
        )}
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-zinc-900 group-hover:underline dark:text-white">
          {title}
        </h3>
        {description && (
          <p className="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
        )}
        <span className="mt-auto pt-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">Read story →</span>
      </div>
    </article>
  );
}

StoryCardFeat.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string,
  avatar: PropTypes.string,
  description: PropTypes.string,
  genre: PropTypes.string,
};

export default StoryCardFeat;
