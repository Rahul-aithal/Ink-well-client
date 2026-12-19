import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import Button from "./ui/button.jsx";
import ViewStoryComponent from "./ViewStory.jsx";

const StoryEditor = ({ story, setStory, handleSave, title, saving = false, hasUnsavedChanges = false }) => {
  const textareaRef = useRef(null);
  const [view, setView] = useState(false);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.max(textareaRef.current.scrollHeight, 480)}px`;
    }
  }, [story, view]);

  const words = story.trim() ? story.trim().split(/\s+/).length : 0;

  return (
    <section className="lg:col-span-8 xl:col-span-9">
      <header className="sticky top-16 z-10 -mx-4 mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-50/90 px-4 py-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90 sm:mx-0 sm:rounded-xl sm:border">
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold">{title || "Untitled story"}</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {words} words · Markdown supported
            {hasUnsavedChanges && <span className="text-amber-600 dark:text-amber-400"> · Unsaved changes</span>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-zinc-300 p-0.5 dark:border-zinc-700" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={!view}
              onClick={() => setView(false)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${!view ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" : "text-zinc-600 dark:text-zinc-400"}`}
            >
              Write
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view}
              onClick={() => setView(true)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${view ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" : "text-zinc-600 dark:text-zinc-400"}`}
            >
              Preview
            </button>
          </div>
          <Button onClick={handleSave} loading={saving} title="Save (Ctrl+S)">
            Save
          </Button>
        </div>
      </header>

      {!view ? (
        <textarea
          ref={textareaRef}
          name="story"
          id="story"
          value={story}
          onChange={(e) => setStory(e.target.value)}
          placeholder="Once upon a time..."
          className="w-full resize-none rounded-2xl border border-zinc-200 bg-white p-5 font-serif text-base leading-relaxed text-zinc-900 shadow-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-600 sm:p-8 sm:text-lg"
        />
      ) : (
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
          {story.trim() ? (
            <ViewStoryComponent story={story} />
          ) : (
            <p className="text-zinc-500 dark:text-zinc-400">Nothing to preview yet.</p>
          )}
        </div>
      )}
    </section>
  );
};

StoryEditor.propTypes = {
  story: PropTypes.string.isRequired,
  setStory: PropTypes.func.isRequired,
  handleSave: PropTypes.func.isRequired,
  title: PropTypes.string,
  saving: PropTypes.bool,
  hasUnsavedChanges: PropTypes.bool,
};

export default StoryEditor;
