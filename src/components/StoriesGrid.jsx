import PropTypes from "prop-types";
import StoryCardFeat from "./StoryCardFeat";

// Shared list of featured stories with visible loading, error and empty states.
function StoriesGrid({ loading, error, stories, skeletons = 3, onRetry, className = "" }) {
  if (loading) {
    return (
      <div className={`grid w-full gap-5 ${className}`}>
        {[...Array(skeletons)].map((_, index) => (
          <div
            key={index}
            className="h-72 w-full animate-pulse rounded-2xl bg-zinc-200 dark:bg-zinc-800"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full rounded-2xl border border-dashed border-zinc-300 px-4 py-10 text-center text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
        <p>Couldn&apos;t load stories. The server may still be waking up.</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 font-medium text-zinc-900 underline underline-offset-4 dark:text-white"
          >
            Try again
          </button>
        )}
      </div>
    );
  }

  if (!stories || stories.length === 0) {
    return (
      <p className="w-full rounded-2xl border border-dashed border-zinc-300 px-4 py-10 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
        No stories yet.
      </p>
    );
  }

  return (
    <div className={`grid w-full gap-5 ${className}`}>
      {stories.map((story) => (
        <StoryCardFeat
          key={story._id}
          avatar={story.avatar}
          description={story.description}
          id={story._id}
          title={story.title}
          genre={story.genre}
        />
      ))}
    </div>
  );
}

StoriesGrid.propTypes = {
  loading: PropTypes.bool,
  error: PropTypes.bool,
  stories: PropTypes.array,
  skeletons: PropTypes.number,
  onRetry: PropTypes.func,
  className: PropTypes.string,
};

export default StoriesGrid;
