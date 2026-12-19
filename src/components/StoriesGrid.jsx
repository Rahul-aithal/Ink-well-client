import PropTypes from "prop-types";
import StoryCardFeat from "./StoryCardFeat";

// Shared list of featured stories with visible loading, error and empty states.
function StoriesGrid({ loading, error, stories, skeletons = 3, onRetry, className = "" }) {
  if (loading) {
    return (
      <div className={`grid gap-4 w-full ${className}`}>
        {[...Array(skeletons)].map((_, index) => (
          <div
            key={index}
            className="animate-pulse bg-gray-300 dark:bg-gray-700 h-48 w-full rounded-xl"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full text-center py-6 text-sm text-gray-600 dark:text-gray-300">
        <p>Couldn&apos;t load stories. The server may still be waking up.</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 underline font-medium hover:font-bold"
          >
            Try again
          </button>
        )}
      </div>
    );
  }

  if (!stories || stories.length === 0) {
    return <p className="w-full text-center text-gray-500 py-6">No stories available</p>;
  }

  return (
    <div className={`grid gap-4 w-full ${className}`}>
      {stories.map((story) => (
        <StoryCardFeat
          key={story._id}
          avatar={story.avatar}
          description={story.description}
          id={story._id}
          title={story.title}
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
