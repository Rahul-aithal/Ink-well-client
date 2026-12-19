import { useDocumentTitle } from "../lib/useDocumentTitle";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { getUserByUsername } from "../apis/user.js";
import StorySettings from "../components/StorySettings.jsx";
import ParticipantsList from "../components/ParticipantsList.jsx";
import StoryEditor from "../components/StoryEditor.jsx";
import OwnerSearch from "../components/OwnerSearcch.jsx";
import { writeStory, updateStory, updateStoryTitle } from "../apis/story.js";
import ImageHandler from "../components/ImageHandler.jsx";
import { createToast } from "../lib/utils.js";
import { Card } from "../components/ui/page.jsx";

function EditStory() {
  const [story, setStory] = useState("");
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [searchForOwners, setSearchForOwners] = useState("");
  const [owners, setOwners] = useState([]);
  const [newOwners, setNewOwners] = useState([]);
  const [isEditable, setIsEditable] = useState(true);
  const [fileData, setFileData] = useState(null);
  const [newStory, setNewStroy] = useState(false);
  const [imageURL, setImageURL] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [storyId, setStroyId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savedStory, setSavedStory] = useState("");
  useDocumentTitle(title ? `Editing ${title}` : "Editor");

  useEffect(() => {
    const story = location.state?.story;
    const title = location.state?.title;
    const newStory = location.state?.newStory;
    const storyId = location.state?.story?._id;

    if (story) {
      setStory(story.story);
      setSavedStory(story.story || "");
      setTitle(story.title);
      setGenre(story.genre);
      setOwners(story.owners);
      setImageURL(story.avatar);
      setStroyId(storyId);
      setNewStroy(newStory ? true : false);
    }

    if (title || newStory) {
      setTitle(title);
    }
  }, [location.state]);

  const handleImageFile = (rawFileData) => {
    setFileData(rawFileData);
  };

  const handleSearchForOwners = async () => {
    try {
      const response = await getUserByUsername(searchForOwners.trim());
      if (response.data.success) {
        const newUsers = response.data.data;
        setNewOwners((prev) => {
          const existingIds = new Set(prev.map((user) => user.id));
          const filteredUsers = newUsers.filter(
            (user) => !existingIds.has(user.id)
          );
          return [...prev, ...filteredUsers];
        });
      }
    } catch (error) {
      console.error("Error searching for owners:", error);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (storyId) {
        const originalTitle = location.state?.story?.title;
        const originalStory = location.state?.story?.story;

        if (title && title !== originalTitle) {
          await updateStoryTitle(storyId, title);
        }

        if (story && story !== originalStory) {
          try {
            const response = await updateStory(storyId, story);
            if (response.status === 200) {
              setSavedStory(story);
              createToast("Story updated successfully!", "success");
              navigate("/your-stories");
            }
          } catch (error) {
            if (error.response.status === 400) {
              createToast("Story is required", "error");
              return;
            }
            if (error.response.status === 404) {
              createToast("Story is not found", "error");
              return;
            }
            if (error.response.status === 403) {
              createToast("Story is not editable", "error");
              return;
            }
            if (error.response.status === 401) {
              createToast(
                "You are not authorized to perform this action",
                "error"
              );
              return;
            }

            createToast("An error occurred while saving the story.", "error");
          }
        }
      } else if (location.state?.newStory) {
        // console.log("Old Saved", location.state?.newStory);
        const description = location.state?.description;
        const owners = newOwners.map((owner) => owner.username);
        try {
          const response = await writeStory({
            title,
            description,
            story,
            genre,
            isEditable,
            owners,
            image: fileData,
          });
          if (response.data.success) {
            setSavedStory(story);
            createToast("Story saved successfully!", "success");
          }

          navigate("/your-stories");
        } catch (error) {
          if (error.response.status === 400) {
            createToast(
              "Title, Description, Story, Genre are all required",
              "error"
            );
            return;
          }
          if (error.response.status === 409) {
            createToast("Story already exists", "error");
            return;
          }
          if (error.response.status === 401) {
            createToast(
              "You are not authorized to perform this action",
              "error"
            );
            return;
          }
          createToast("An error occurred while saving the story.", "error");
          console.log(error);
        }
      }
    } catch (error) {
      createToast("An error occurred while saving the story.", "error");
    } finally {
      setSaving(false);
    }
  };

  const hasUnsavedChanges = story !== savedStory;

  // Warn before closing the tab with unsaved writing.
  useEffect(() => {
    if (!hasUnsavedChanges) return;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasUnsavedChanges]);

  // Ctrl+S / Cmd+S saves.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!saving) handleSave();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const handleChangeEditable = () => {
    setIsEditable((prevState) => !prevState);
  };

  const handleDeleteParticipants = (userId) => {
    setNewOwners((prev) => prev.filter((user) => user._id !== userId));
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <aside className="flex flex-col gap-6 lg:col-span-4 xl:col-span-3">
        <Card className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Thumbnail
          </h2>
          <ImageHandler
            storyId={storyId}
            setImageFile={handleImageFile}
            imageURL={imageURL}
            newStory={newStory}
          />
        </Card>
        <Card className="flex flex-col gap-4">
          <StorySettings
            title={title}
            setTitle={setTitle}
            genre={genre}
            setGenre={setGenre}
            isEditable={isEditable}
            handleChangeEditable={handleChangeEditable}
          />
        </Card>
        <Card className="flex flex-col gap-4">
          <ParticipantsList owners={owners} />
          <OwnerSearch
            searchForOwners={searchForOwners}
            setSearchForOwners={setSearchForOwners}
            handleSearchForOwners={handleSearchForOwners}
          />
          {newOwners.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {newOwners.map((newOwner) => (
                <span
                  key={newOwner._id}
                  className="inline-flex items-center gap-1 rounded-full border border-zinc-300 py-1 pl-3 pr-1 text-sm dark:border-zinc-700"
                >
                  {newOwner.username}
                  <button
                    type="button"
                    onClick={() => handleDeleteParticipants(newOwner._id)}
                    className="rounded-full p-0.5 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-900 dark:hover:bg-zinc-700 dark:hover:text-white"
                    aria-label={`Remove ${newOwner.username}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="h-4 w-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ))}
            </div>
          )}
        </Card>
      </aside>
      <StoryEditor
        story={story}
        setStory={setStory}
        handleSave={handleSave}
        title={title}
        saving={saving}
        hasUnsavedChanges={hasUnsavedChanges}
      />
    </div>
  );
}

export default EditStory;
