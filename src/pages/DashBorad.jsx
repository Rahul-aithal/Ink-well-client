import { useDocumentTitle } from "../lib/useDocumentTitle";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { getAllStories } from "../apis/story";
import NotificationCard from "../components/NotificationCard";
import StoriesGrid from "../components/StoriesGrid";
import Button from "../components/ui/button";
import { Card, PageHeader } from "../components/ui/page";
import { createToast } from "../lib/utils";
import { setStories } from "../store/storySlice";

const query = {
  search: "all",
  limit: 4,
  sortBy: "title",
  sortType: "asc",
  username: "",
};

function DashBorad() {
  useDocumentTitle("Dashboard");
  const [stories, setStoriesState] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const username = useSelector((state) => state.auth.userData?.username);
  const cachedStories = useSelector((state) => state.story.stories);

  const loadStories = useCallback(() => {
    setLoading(true);
    setError(false);
    getAllStories(query)
      .then((response) => {
        const list = response.data?.data?.stories || [];
        setStoriesState(list);
        dispatch(setStories({ stories: list }));
      })
      .catch((err) => {
        setError(true);
        createToast(err.message, "error");
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  useEffect(() => {
    if (cachedStories && cachedStories.length >= 2) {
      setStoriesState(cachedStories.slice(0, 4));
    } else {
      loadStories();
    }
    // Load once on mount; cached stories are reused when present.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <PageHeader
        title={username ? `Welcome back, ${username}` : "Welcome back"}
        description="Pick up where you left off, or start something new."
        actions={
          <>
            <Button variant="empty" onClick={() => navigate("/your-stories")}>
              Your stories
            </Button>
            <Button onClick={() => navigate("/create-join-story")}>New story</Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <h2 className="mb-4 text-lg font-semibold">Recommended stories</h2>
          <StoriesGrid
            loading={loading}
            error={error}
            stories={stories}
            skeletons={2}
            onRetry={loadStories}
            className="grid-cols-1 sm:grid-cols-2"
          />
        </section>

        <Card className="h-fit">
          <h2 className="text-lg font-semibold">Notifications</h2>
          <NotificationCard />
        </Card>
      </div>
    </div>
  );
}

export default DashBorad;
