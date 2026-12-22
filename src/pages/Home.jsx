import { useDocumentTitle } from "../lib/useDocumentTitle";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { getAllStories } from "../apis/story";
import StoriesGrid from "../components/StoriesGrid";
import Button from "../components/ui/button";
import { createToast } from "../lib/utils";
import { setStories } from "../store/storySlice";

const query = {
  search: "all",
  limit: 3,
  sortBy: "title",
  sortType: "asc",
  username: "",
};

const steps = [
  {
    title: "Start a story",
    text: "Give it a title and a short description, then write the opening in Markdown.",
  },
  {
    title: "Open it up",
    text: "Turn on “Anyone can write” and other writers can add the next part.",
  },
  {
    title: "Write it together",
    text: "Each part shows who wrote it. Only you can change your own words.",
  },
];

export function Home() {
  useDocumentTitle(null);
  const isSignedIn = useSelector((state) => state.auth.status);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [topStories, setTopStories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const cachedStories = useSelector((state) => state.story.stories);

  const loadStories = useCallback(() => {
    setLoading(true);
    setError(false);
    getAllStories(query)
      .then((response) => {
        const stories = response.data?.data?.stories || [];
        setTopStories(stories);
        dispatch(setStories({ stories }));
      })
      .catch((err) => {
        setError(true);
        createToast(err.message, "error");
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  useEffect(() => {
    if (cachedStories && cachedStories.length >= 3) {
      setTopStories(cachedStories.slice(0, 3));
    } else {
      loadStories();
    }
    // Load once on mount; cached stories are reused when present.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col gap-16">
      {/* Hero */}
      <section className="flex flex-col items-center py-6 text-center sm:py-12">
        <span className="mb-4 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          Collaborative storytelling
        </span>
        <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
          Write stories together with writers everywhere
        </h1>
        <p className="mt-4 max-w-xl text-base text-zinc-600 dark:text-zinc-400 sm:text-lg">
          Start a story, open it up and let others carry it on. Markdown keeps the formatting
          simple.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" onClick={() => navigate(isSignedIn ? "/create-join-story" : "/sign-up")}>
            {isSignedIn ? "Start writing" : "Get started"}
          </Button>
          <Button
            size="lg"
            variant="empty"
            onClick={() =>
              document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Read stories
          </Button>
        </div>
      </section>

      {/* Featured stories */}
      <section id="featured" className="scroll-mt-24">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Featured stories</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              A few stories from the community.
            </p>
          </div>
        </div>
        <StoriesGrid
          loading={loading}
          error={error}
          stories={topStories}
          skeletons={3}
          onRetry={loadStories}
          className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        />
      </section>

      {/* How it works */}
      <section>
        <h2 className="mb-5 text-2xl font-bold tracking-tight">How it works</h2>
        <ol className="grid gap-5 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-sm font-semibold text-white dark:bg-white dark:text-zinc-900">
                {index + 1}
              </span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {!isSignedIn && (
        <section className="flex flex-col items-center gap-4 rounded-2xl bg-zinc-900 px-6 py-10 text-center text-white dark:bg-white dark:text-zinc-900">
          <h2 className="text-2xl font-bold tracking-tight">Ready to write your first story?</h2>
          <div className="flex gap-3">
            <Button
              className="bg-white text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-700"
              onClick={() => navigate("/sign-up")}
            >
              Create an account
            </Button>
            <Button
              variant="ghost"
              className="text-white hover:bg-white/10 dark:text-zinc-900 dark:hover:bg-zinc-900/10"
              onClick={() => navigate("/sign-in")}
            >
              Sign in
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}
