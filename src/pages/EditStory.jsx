import { useDocumentTitle } from "../lib/useDocumentTitle";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import StorySettings from "../components/StorySettings.jsx";
import StoryEditor from "../components/StoryEditor.jsx";
import { writeStory, updateStory, updateStoryTitle, setStoryOpen, getStoryById } from "../apis/story.js";
import ImageHandler from "../components/ImageHandler.jsx";
import { createToast } from "../lib/utils.js";
import { Card } from "../components/ui/page.jsx";

function EditStory() {
  const [story, setStory] = useState("");
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  // What the server has, so the switch only saves when it really changed.
  const [savedOpen, setSavedOpen] = useState(false);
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
      setImageURL(story.avatar);
      setStroyId(storyId);
      setNewStroy(newStory ? true : false);
    }

    if (title || newStory) {
      setTitle(title);
    }
  }, [location.state]);

  // Lists of stories don't all say whether a story is open, so ask for it.
  useEffect(() => {
    if (!storyId) return;
    getStoryById(storyId)
      .then((response) => {
        const open = !!response.data.data?.isOpen;
        setIsOpen(open);
        setSavedOpen(open);
      })
      .catch(() => {});
  }, [storyId]);

  const handleImageFile = (rawFileData) => {
    setFileData(rawFileData);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (storyId) {
        const originalTitle = location.state?.story?.title;
        const originalStory = location.state?.story?.story;

        let savedSettings = false;
        if (title && title !== originalTitle) {
          await updateStoryTitle(storyId, title);
          savedSettings = true;
        }
        if (isOpen !== savedOpen) {
          await setStoryOpen(storyId, isOpen);
          setSavedOpen(isOpen);
          savedSettings = true;
        }
        if (savedSettings && (!story || story === originalStory)) {
          createToast("Story updated successfully!", "success");
          navigate("/your-stories");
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
        try {
          const response = await writeStory({
            title,
            description,
            story,
            genre,
            // Owners can always edit their own story.
            isEditable: true,
            isOpen,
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

  const handleChangeOpen = () => {
    setIsOpen((prevState) => !prevState);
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
            isOpen={isOpen}
            handleChangeOpen={handleChangeOpen}
          />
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
