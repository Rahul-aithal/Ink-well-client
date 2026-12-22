import { useDocumentTitle } from "../lib/useDocumentTitle";
import { useEffect, useState } from "react";
import { Input, LabelInputContainer } from "../components/ui/input";
import { Label } from "../components/ui/label";
import Button from "../components/ui/button";
import { Card, PageHeader } from "../components/ui/page";
import { useNavigate } from "react-router";
import { getAllStories } from "../apis/story";
import { createToast } from "../lib/utils";

function Story() {
  useDocumentTitle("Write");
  const [searchValue, setSearchValue] = useState("");
  const [errorValue, setErrorValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchedStories, setSearchedStories] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  // Search stories as you type (waits briefly so every key press isn't a request).
  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setErrorValue("");
        const params = {
          search: searchValue.trim() || "all",
          limit: 10,
          sortBy: "title",
          sortType: "asc",
          open: "true",
        };
        const response = await getAllStories(params);
        if (response.data.success) {
          setSearchedStories(response.data.data.stories || []);
        }
      } catch (error) {
        console.error(error.response);
        setErrorValue("Couldn't search stories right now. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchValue]);

  const handleCreateStory = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      return createToast("Add a title and a description first", "warning");
    }
    navigate("/edit-stories", {
      state: { title: title.trim(), description: description.trim(), newStory: true },
    });
  };

  // Joining means reading the story and adding the next part on its page.
  const handleJoinStory = (story) => {
    navigate(`/story/${story._id}`);
  };

  return (
    <div>
      <PageHeader title="Write" description="Start a new story, or join one that's already going." />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold">Start a new story</h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            You&apos;ll write the opening and choose whether anyone can add to it.
          </p>
          <form className="mt-5 flex flex-col gap-4" onSubmit={handleCreateStory}>
            <LabelInputContainer>
              <Label htmlFor="story-title">Title</Label>
              <Input
                id="story-title"
                placeholder="The lighthouse at the end of the world"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </LabelInputContainer>
            <LabelInputContainer>
              <Label htmlFor="story-description">Description</Label>
              <Input
                id="story-description"
                placeholder="What's this story about?"
                type="textarea"
                className="min-h-40"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </LabelInputContainer>
            <Button type="submit" className="w-full sm:w-auto sm:self-end">
              Continue to editor →
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">Join an existing story</h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            These stories are open: anyone can add the next part.
          </p>
          <div className="mt-5">
            <Input
              id="search-story"
              placeholder="Search stories"
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              aria-label="Search stories"
            />
          </div>

          <div className="mt-4 flex max-h-[28rem] flex-col gap-3 overflow-y-auto pr-1">
            {loading &&
              [0, 1, 2].map((i) => (
                <div key={i} className="h-24 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800" />
              ))}
            {!loading && errorValue && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{errorValue}</p>
            )}
            {!loading && !errorValue && searchedStories.length === 0 && (
              <p className="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
                No open stories match that search.
              </p>
            )}
            {!loading &&
              !errorValue &&
              searchedStories.map((story) => (
                <div
                  key={story._id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800"
                >
                  <div className="min-w-0">
                    <h3 className="truncate font-medium">{story.title}</h3>
                    {story.description && (
                      <p className="mt-0.5 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {story.description}
                      </p>
                    )}
                    {story.genre && (
                      <span className="mt-2 inline-block rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                        {story.genre}
                      </span>
                    )}
                  </div>
                  <Button size="sm" variant="empty" onClick={() => handleJoinStory(story)}>
                    Join
                  </Button>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Story;
