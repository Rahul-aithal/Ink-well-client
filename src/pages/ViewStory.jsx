import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { getStoryById } from "../apis/story";
import ViewStoryComponent from "../components/ViewStory";
import StoryParts from "../components/StoryParts";
function ViewStory() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = useParams();
  // /story/:storyId is shareable; /view-story with state is kept for old links.
  const storyId = params.storyId || location.state?.storyId;

  const [story, setStory] = useState(null);
  const [error, setError] = useState("");
  const userData = useSelector((state) => state.auth.userData);
  const isSignedIn = useSelector((state) => state.auth.status);
  const isOwner = !!story?.owners?.some((owner) => (owner?._id ?? owner) === userData?._id);
  useDocumentTitle(story?.title || "Story");

  useEffect(() => {
    const fetchStory = async () => {
      try {
        setError("");
        const response = await getStoryById(storyId);
        if (response.data.success) {
          setStory(response.data.data);
        } else {
          setError("Couldn't load this story.");
        }
      } catch (error) {
        console.error("Failed to fetch the story:", error);
        setError(
          error.response?.status === 404
            ? "This story doesn't exist anymore."
            : "Couldn't load this story. Please try again."
        );
      }
    };

    if (storyId) {
      fetchStory();
    }
  }, [storyId]);

  // Opening /view-story directly or refreshing it loses the story id,
  // which used to leave "Loading story..." on screen forever.
  if (!storyId || error) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-center">
        <p className="text-zinc-600 dark:text-zinc-400">{error || "Pick a story to read first."}</p>
        <Link to="/" className="font-medium text-zinc-900 underline underline-offset-4 dark:text-white">
          Back to stories
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-6 text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
      >
        ← Back
      </button>
      {story ? (
        <>
          <ViewStoryComponent story={story.story} title={story.title} />
          <StoryParts
            storyId={story._id}
            parts={story.parts ?? []}
            isOpen={!!story.isOpen}
            isOwner={isOwner}
            isSignedIn={isSignedIn}
            onChange={(parts) => setStory((current) => ({ ...current, parts }))}
          />
        </>
      ) : (
        <div className="flex flex-col gap-4" aria-label="Loading story">
          <div className="h-10 w-2/3 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="h-4 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewStory;
