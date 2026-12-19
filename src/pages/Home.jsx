import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { getAllStories } from "../apis/story";
import StoriesGrid from "../components/StoriesGrid";
import Button from "../components/ui/button";
import { InfiniteMovingCards } from "../components/ui/infinite-moving-cards";
import { createToast } from "../lib/utils";
import { setStories } from "../store/storySlice";

const testimonials = [
  {
    quote:
      "The only limit to our realization of tomorrow is our doubts of today.",
    name: "Franklin D. Roosevelt",
    title: "32nd President of the United States",
  },
  {
    quote:
      "In the end, we will remember not the words of our enemies, but the silence of our friends.",
    name: "Martin Luther King Jr.",
    title: "Civil Rights Leader",
  },
  {
    quote:
      "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    name: "Winston Churchill",
    title: "Former British Prime Minister",
  },
  {
    quote: "The best way to predict the future is to invent it.",
    name: "Alan Kay",
    title: "Computer Scientist",
  },
  {
    quote: "Life is what happens when you're busy making other plans.",
    name: "John Lennon",
    title: "Musician, The Beatles",
  },
];
const query = {
  search: "all",
  limit: 3,
  sortBy: "title",
  sortType: "asc",
  username: "",
};

export function Home() {
  const isSignined = useSelector((state) => state.auth.status);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const InfiniteReviews = useMemo(
    () => (
      <div className="w-[20rem] md:w-full h-[40rem] rounded-md flex flex-col antialiased bg-white dark:bg-transparent dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden ">
        <InfiniteMovingCards
          items={testimonials}
          direction="right"
          speed="fast"
        />
      </div>
    ),
    []
  );
  const [topThreedStories, setTopThreedStories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const soterdSotries = useSelector((state) => state.story.stories);

  const loadStories = useCallback(() => {
    setLoading(true);
    setError(false);
    getAllStories(query)
      .then((response) => {
        const stories = response.data?.data?.stories || [];
        setTopThreedStories(stories);
        dispatch(setStories({ stories }));
      })
      .catch((err) => {
        setError(true);
        createToast(err.message, "error");
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  useEffect(() => {
    if (soterdSotries && soterdSotries.length >= 3) {
      setTopThreedStories(soterdSotries.slice(0, 3));
    } else {
      loadStories();
    }
    // Load once on mount; cached stories are reused when present.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="flex flex-col items-center gap-5 justify-around py-3 px-2 md:px-10">
      {/* Heading Starts  */}
      <div className="text-center flex flex-col items-center">
        <h1 className="text-lg md:text-xl font-extrabold dark:text-white my-2">
          Welcome to Ink Well
        </h1>
        <p className="text-xs md:text-sm text-gray-600 my-2 dark:text-gray-300">
          Collaborate with writers around the world and create amazing stories
          together
        </p>
        <Button
          onClick={() =>
            isSignined ? navigate("/dashboard") : navigate("/sign-up")
          }
          className="rounded-lg text-xs h-10 my-2 py-3 max-w-24"
        >
          Get Started
        </Button>
      </div>
      {/* Heading Ends  */}

      {/* Stories Preview Starts */}
      <div className="w-full">
        <h1 className="text-lg md:text-xl font-extrabold text-center md:text-left">
          Featured Stories
        </h1>
        <div className="mt-4">
          <StoriesGrid
            loading={loading}
            error={error}
            stories={topThreedStories}
            skeletons={3}
            onRetry={loadStories}
            className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          />
        </div>
      </div>
      {/* Stories Preview Ends */}

      {/* Quick Reviews */}
      {/* <div className="w-full">{InfiniteReviews}</div>*/}
      {/* Quick Reviews */}

      {!isSignined && (
        <div className="flex gap-5">
          <Button
            onClick={() => navigate("/sign-in")}
            className={"rounded-2xl h-10 min-w-24 text-xs my-0 mx-1"}
          >
            Sign In
          </Button>

          <Button
            onClick={() => navigate("/sign-up")}
            className={"rounded-2xl h-10 min-w-24 text-xs my-0 mx-1"}
          >
            Sign Up
          </Button>
        </div>
      )}
    </div>
  );
}
