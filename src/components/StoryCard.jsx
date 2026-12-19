import PropTypes from "prop-types";
import { useState } from "react";
import { useNavigate } from "react-router";
import Button from "./ui/button";
import { TextArea } from "./ui/textArea";
import { StoryImage } from "./StoryCardFeat";
import { deleteStory, updateStoryDesc } from "../apis/story";
import { createToast } from "../lib/utils";

const errorToast = (error, fallback) => {
  const status = error.response?.status;
  if (status === 404) return createToast("Story not found", "error");
  if (status === 403) return createToast("This story isn't editable", "warning");
  if (status === 402 || status === 401) return createToast("You're not allowed to change this story", "warning");
  return createToast(fallback, "error");
};

const StoryCard = ({ story, onDeleted }) => {
  const navigate = useNavigate();
  const [description, setDescription] = useState(story.description || "");
  const [draft, setDraft] = useState(story.description || "");
  const [editingDesc, setEditingDesc] = useState(false);
  const [savingDesc, setSavingDesc] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const saveDescription = async () => {
    if (draft === description) return setEditingDesc(false);
    setSavingDesc(true);
    try {
      await updateStoryDesc(story._id, draft);
      setDescription(draft);
      setEditingDesc(false);
      createToast("Description updated", "success");
    } catch (error) {
      errorToast(error, "Couldn't update the description");
    } finally {
      setSavingDesc(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const response = await deleteStory({ storyId: story._id });
      if (response.status === 200) {
        createToast("Story deleted", "success");
        onDeleted?.(story._id);
      }
    } catch (error) {
      errorToast(error, "Couldn't delete the story");
      setDeleting(false);
      setConfirmDelete(false);
    }
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <StoryImage src={story.avatar} alt={story.title} className="aspect-[16/9] w-full bg-zinc-100 dark:bg-zinc-800" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-wrap gap-2">
          {story.genre && (
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              {story.genre}
            </span>
          )}
          {story.status && (
            <span className="rounded-full border border-zinc-200 px-2 py-0.5 text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
              {story.status}
            </span>
          )}
        </div>
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug">{story.title}</h3>

        {editingDesc ? (
          <div className="flex flex-col gap-2">
            <TextArea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Story description"
              autoFocus
            />
            <div className="flex gap-2">
              <Button size="sm" onClick={saveDescription} loading={savingDesc}>
                Save
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setDraft(description);
                  setEditingDesc(false);
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="group">
            <p className="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-400">
              {description || "No description yet."}
            </p>
            <button
              type="button"
              onClick={() => setEditingDesc(true)}
              className="mt-1 text-xs font-medium text-zinc-500 underline-offset-4 hover:text-zinc-900 hover:underline dark:hover:text-white"
            >
              Edit description
            </button>
          </div>
        )}

        <div className="mt-auto flex flex-wrap gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
          {confirmDelete ? (
            <>
              <span className="mr-auto self-center text-sm text-zinc-700 dark:text-zinc-300">Delete this story?</span>
              <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(false)} disabled={deleting}>
                Cancel
              </Button>
              <Button size="sm" variant="red" onClick={handleDelete} loading={deleting}>
                Delete
              </Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="empty" onClick={() => navigate("/view-story", { state: { storyId: story._id } })}>
                Read
              </Button>
              <Button size="sm" onClick={() => navigate("/edit-stories", { state: { story } })}>
                Edit
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="ml-auto text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                onClick={() => setConfirmDelete(true)}
              >
                Delete
              </Button>
            </>
          )}
        </div>
      </div>
    </article>
  );
};

StoryCard.propTypes = {
  story: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string,
    description: PropTypes.string,
    avatar: PropTypes.string,
    genre: PropTypes.string,
    status: PropTypes.string,
  }).isRequired,
  onDeleted: PropTypes.func,
};

export default StoryCard;
