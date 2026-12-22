import PropTypes from "prop-types";
import { Label } from "./ui/label";
import { Input, LabelInputContainer } from "./ui/input";

const StorySettings = ({ title, setTitle, genre, setGenre, isOpen, handleChangeOpen }) => {
  return (
    <section className="flex w-full flex-col gap-4">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Details
      </h2>
      <LabelInputContainer>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          placeholder="Story title"
          value={title || ""}
          type="text"
          onChange={(e) => setTitle(e.target.value)}
        />
      </LabelInputContainer>
      <LabelInputContainer>
        <Label htmlFor="genre">Genre</Label>
        <Input
          id="genre"
          placeholder="Fantasy, Mystery..."
          value={genre || ""}
          onChange={(e) => setGenre(e.target.value)}
          type="text"
        />
      </LabelInputContainer>
      <label className="flex cursor-pointer items-center justify-between gap-3">
        <span>
          <span className="block text-sm font-medium text-zinc-800 dark:text-zinc-200">Anyone can write</span>
          <span className="block text-xs text-zinc-500 dark:text-zinc-400">
            Anyone signed in can add the next part. Only you can change what&apos;s written.
          </span>
        </span>
        <input
          type="checkbox"
          role="switch"
          checked={isOpen}
          onChange={handleChangeOpen}
          className="peer sr-only"
        />
        <span
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-zinc-400 ${
            isOpen ? "bg-zinc-900 dark:bg-white" : "bg-zinc-300 dark:bg-zinc-700"
          }`}
          aria-hidden="true"
        >
          <span
            className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform dark:bg-zinc-900 ${
              isOpen ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </span>
      </label>
    </section>
  );
};

StorySettings.propTypes = {
  title: PropTypes.string,
  setTitle: PropTypes.func.isRequired,
  genre: PropTypes.string,
  setGenre: PropTypes.func.isRequired,
  isOpen: PropTypes.bool,
  handleChangeOpen: PropTypes.func.isRequired,
};

export default StorySettings;
