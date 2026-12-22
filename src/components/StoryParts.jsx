import PropTypes from "prop-types";
import { useState } from "react";
import { Link } from "react-router-dom";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { addStoryPart, deleteStoryPart } from "../apis/story";
import { createToast } from "../lib/utils";
import { TextArea } from "./ui/textArea";
import Button from "./ui/button";

const MAX = 5000;

// The parts people added to a story, and the form for adding the next one.
// Anyone signed in can add to an open story; only its owners can remove parts.
function StoryParts({ storyId, parts, isOpen, isOwner, isSignedIn, onChange }) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const canAdd = isOpen || isOwner;

  const add = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSending(true);
    try {
      const response = await addStoryPart(storyId, text.trim());
      onChange(response.data.data.parts);
      setText("");
      createToast("Your part was added", "success");
    } catch (error) {
      const status = error.response?.status;
      createToast(
        status === 403
          ? "This story isn't open for new parts anymore"
          : "Couldn't add your part. Please try again.",
        "error"
      );
    } finally {
      setSending(false);
    }
  };

  const remove = async (partId) => {
    try {
      const response = await deleteStoryPart(storyId, partId);
      onChange(response.data.data.parts);
      createToast("Part removed", "success");
    } catch {
      createToast("Couldn't remove that part. Please try again.", "error");
    }
  };

  if (!parts.length && !canAdd) return null;

  return (
    <section className="mx-auto mt-12 w-full max-w-3xl" aria-label="Parts added by other writers">
      {parts.map((part) => (
        <article key={part._id} className="border-t border-zinc-200 py-8 dark:border-zinc-800">
          <div className="prose prose-zinc max-w-none font-serif prose-p:leading-relaxed dark:prose-invert sm:prose-lg">
            <Markdown remarkPlugins={[remarkGfm]}>{part.text}</Markdown>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400">
            <span>Added by {part.author?.username ?? "a writer who left"}</span>
            {isOwner && (
              <Button size="sm" variant="ghost" onClick={() => remove(part._id)}>
                Remove
              </Button>
            )}
          </div>
        </article>
      ))}

      {canAdd && (
        <div className="border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Add the next part</h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Anyone signed in can carry the story on. Markdown works here too.
          </p>
          {isSignedIn ? (
            <form onSubmit={add} className="mt-4 flex flex-col gap-3">
              <label htmlFor="next-part" className="sr-only">
                Your part
              </label>
              <TextArea
                id="next-part"
                rows={5}
                value={text}
                maxLength={MAX}
                placeholder="What happens next?"
                onChange={(e) => setText(e.target.value)}
              />
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {text.length} / {MAX}
                </span>
                <Button type="submit" disabled={sending || !text.trim()}>
                  {sending ? "Adding..." : "Add part"}
                </Button>
              </div>
            </form>
          ) : (
            <p className="mt-4">
              <Link to="/sign-in" className="font-medium text-zinc-900 underline underline-offset-4 dark:text-white">
                Sign in to add the next part
              </Link>
            </p>
          )}
        </div>
      )}
    </section>
  );
}

StoryParts.propTypes = {
  storyId: PropTypes.string.isRequired,
  parts: PropTypes.array.isRequired,
  isOpen: PropTypes.bool,
  isOwner: PropTypes.bool,
  isSignedIn: PropTypes.bool,
  onChange: PropTypes.func.isRequired,
};

export default StoryParts;
