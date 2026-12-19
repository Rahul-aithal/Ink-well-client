import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { updateStroyThumbnail } from "../apis/story";
import { createToast } from "../lib/utils";
import { Spinner } from "./ui/button";

function ImageHandler({ storyId, setImageFile, newStory, imageURL }) {
  const [file, setFile] = useState({
    url: null,
    name: null,
    type: null,
    raw: null, // Store raw file for upload
  });
  const [URL, setURL] = useState(null);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [copybtn, setCopybtn] = useState({ value: "", visible: false });
  const handleCopy = async () => {
     try {
       if (copybtn.value.length === 0 || !copybtn.visible) {
         toast.info("Nothing to copy");
         return;
       }
       // Uses the browser's Clipboard API
       const copyText = `![thumbnail](${copybtn.value.replace(/\?.*$/, "")})`
       await navigator.clipboard.writeText(copyText);
       createToast("Copied", "success");

     } catch (error) {
       console.error("Failed to copy text: ", error);
     }
   };
  function handleChange(e) {
    const fileData = e.target.files?.[0];
    if (fileData) {
      if (fileData.type.startsWith("image/")) {
        const objectURL = window.URL.createObjectURL(fileData);
        setFile({
          url: objectURL,
          name: fileData.name,
          type: fileData.type,
          raw: fileData, // Store raw file for upload
        });
        setError(null);
        if (!newStory) setImageFile(fileData);
      } else {
        setError("Please select an image file.");
        setFile({ url: null, name: null, type: null, raw: null });
      }
    }
  }

  useEffect(() => {
    if (imageURL) {
      setURL(imageURL);
      setCopybtn({value:imageURL,visible:true})
    }
  }, [imageURL]);

  useEffect(() => {
    if (file.url) {
      setURL(file.url);

      setCopybtn({value:"",visible:false})
    }

    return () => {
      if (file.url) {
        window.URL.revokeObjectURL(file.url);
      }
    };
  }, [file.url]);

  async function uploadImage() {
    if (!file.raw) {
      setError("No file selected for upload.");
      return;
    }

    try {
      setUploading(true);
      const response = await updateStroyThumbnail(storyId, file.raw);
      if (response.status === 200) {
        const imageUrl = response.data.data.imageURL;
        setURL(imageUrl);
        setCopybtn({ value: imageUrl, visible: true });
        setFile({ name: null, raw: null, type: null, url: null });
        createToast("Image uploaded successfully!", "success");

      }
    } catch (error) {
      if (error.response?.status === 401) {
        createToast("You are not authorized to perform this action", "warning");
        return;
      }
      console.error(error);
      setError("Image upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex w-full flex-col gap-3">
      {URL ? (
        <div className="group relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
          <img src={URL} alt="Story thumbnail" className="aspect-[16/9] w-full object-cover" />
          {storyId && file.raw && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow hover:bg-zinc-100 disabled:opacity-70"
                onClick={uploadImage}
                disabled={uploading}
              >
                {uploading && <Spinner />}
                {uploading ? "Uploading..." : "Save new thumbnail"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex aspect-[16/9] w-full items-center justify-center rounded-xl border border-dashed border-zinc-300 text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
          No thumbnail yet
        </div>
      )}

      <label
        htmlFor="file-upload"
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus-within:ring-2 focus-within:ring-zinc-400 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
      >
        <input id="file-upload" type="file" accept="image/*" className="sr-only" onChange={handleChange} />
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <span className="truncate">{file.name ? file.name : URL ? "Choose a different image" : "Choose an image"}</span>
      </label>

      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      {copybtn.visible && copybtn.value && (
        <button
          type="button"
          onClick={handleCopy}
          className="text-left text-xs font-medium text-zinc-600 underline underline-offset-4 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          Copy thumbnail as Markdown
        </button>
      )}
    </div>
  );
}

ImageHandler.propTypes = {
  storyId: PropTypes.string,
  setImageFile: PropTypes.func.isRequired,
  newStory: PropTypes.bool,
  imageURL: PropTypes.string,
};

export default ImageHandler;
