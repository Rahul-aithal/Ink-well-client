import { useDocumentTitle } from "../lib/useDocumentTitle";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { getUserHistory } from "../apis/user";
import StatusDropdown from "../components/StatusDropdown";
import GenreDropdown from "../components/GenreDropdown";
import StoryCard from "../components/StoryCard";
import Button from "../components/ui/button";
import { PageHeader } from "../components/ui/page";

const UserStories = () => {
  useDocumentTitle("Your stories");
  const navigate = useNavigate();
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserStories = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getUserHistory();
        if (response.data.success) {
          setStories(response.data.data.storyHistory || []);
        }
      } catch (err) {
        setError("Couldn't load your stories. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserStories();
  }, []);

  // Filter for display only, so changing a filter never loses stories.
  const visibleStories = useMemo(() => {
    let filteredStories = stories;

    if (selectedStatus !== "All") {
      filteredStories = filteredStories.filter((story) =>
        story.status?.toLowerCase().includes(selectedStatus?.toLowerCase())
      );
    }

    if (selectedGenre !== "All") {
      filteredStories = filteredStories.filter(
        (story) => story.genre?.toLowerCase() === selectedGenre?.toLowerCase()
      );
    }

    return filteredStories;
  }, [selectedGenre, selectedStatus, stories]);

  const handleDeleted = (id) => setStories((prev) => prev.filter((story) => story._id !== id));

  return (
    <div>
      <PageHeader
        title="Your stories"
        description="Stories you've started or joined."
        actions={<Button onClick={() => navigate("/create-join-story")}>New story</Button>}
      />

      <div className="mb-6 flex flex-wrap items-center gap-4">
        <StatusDropdown selectedStatus={selectedStatus} handleStatusSelection={setSelectedStatus} />
        <GenreDropdown selectedGenre={selectedGenre} handleGenreSelection={setSelectedGenre} />
      </div>

      {loading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-80 animate-pulse rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
          ))}
        </div>
      )}

      {!loading && error && (
        <p className="rounded-2xl border border-dashed border-zinc-300 px-4 py-10 text-center text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
          {error}
        </p>
      )}

      {!loading && !error && visibleStories.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-zinc-300 px-4 py-12 text-center dark:border-zinc-700">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {stories.length === 0 ? "You haven't written any stories yet." : "No stories match these filters."}
          </p>
          {stories.length === 0 && (
            <Button onClick={() => navigate("/create-join-story")}>Start your first story</Button>
          )}
        </div>
      )}

      {!loading && !error && visibleStories.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleStories.map((story) => (
            <StoryCard key={story._id} story={story} onDeleted={handleDeleted} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserStories;
