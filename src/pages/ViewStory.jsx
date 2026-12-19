import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getStoryById } from "../apis/story";
import ViewStoryComponent from "../components/ViewStory";
function ViewStory() {
  const location = useLocation();
  const storyId = location.state?.storyId; // Get the storyId from the navigation state

  const [story, setStory] = useState(null);
  const [error, setError] = useState("");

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
      <div className="min-h-[60vh] p-6 flex flex-col gap-3 justify-center items-center text-center">
        <p>{error || "Pick a story to read first."}</p>
        <Link to="/" className="underline font-medium hover:font-bold">
          Back to stories
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 flex justify-center items-center ">
      {story ? (
        <ViewStoryComponent story={story.story} title={story.title} />
      ) : (
        <p>Loading story...</p>
      )}
    </div>
  );
}

export default ViewStory;
