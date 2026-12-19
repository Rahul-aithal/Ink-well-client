import { useDocumentTitle } from "../lib/useDocumentTitle";
import { PageHeader } from "../components/ui/page";

const updates = [
  {
    title: "Notification System Now Down",
    description:
      "The notification system has been successfully implemented! Users will now receive real-time updates and alerts about activities related to their account and other important events. But due technical reason it has been taken down",
  },
  {
    title: "Interactive Comments and Likes Feature",
    description:
      "Users will soon be able to interact with content by leaving comments and liking posts. This feature will enhance engagement and allow users to express their opinions and feedback on various stories and posts.",
  },
  {
    title: "User and Story Avatars Are Now Available",
    description:
      "Avatars have been introduced for both users and stories! This personalization helps visually distinguish users and adds identity to stories. You can now upload your profile picture and enjoy a more visually engaging experience.",
  },
  {
    title: "New Sign-In Options for Improved Access",
    description:
      "We will offer a new sign-in option to streamline the login process. This feature aims to make it easier for users to access their accounts with additional login methods or enhanced security features.",
  },
  {
    title: "Future Authentication Enhancements",
    description:
      "We are planning to enhance our authentication system with more robust security measures. This will involve additional steps in the authentication process to ensure the safety and security of user accounts and sensitive information.",
  },
  {
    title: "Markdown Support Added for Stories",
    description:
      "You can now write and view stories with full Markdown support. Formatting like **bold**, *italics*, `code`, and even lists and headings will render beautifully in your stories. Whitespace and line breaks are also preserved properly!",
  },
];

const NewsUpdates = () => {
  useDocumentTitle("What's new");
  return (
    <div>
      <PageHeader
        title="What's new"
        description="The newest features and improvements coming to InkWell."
      />
      <div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {updates.map((update, index) => (
            <div
              key={index}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <h2 className="mb-2 font-semibold text-zinc-900 dark:text-white">{update.title}</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{update.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsUpdates;
