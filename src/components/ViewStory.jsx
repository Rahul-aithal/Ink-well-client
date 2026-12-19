import PropTypes from "prop-types";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

function ViewStoryComponent({ title, story }) {
  return (
    <article className="mx-auto w-full max-w-3xl">
      {title && (
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          {title}
        </h1>
      )}
      <div className="prose prose-zinc max-w-none font-serif prose-headings:font-sans prose-p:leading-relaxed dark:prose-invert sm:prose-lg">
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            // eslint-disable-next-line no-unused-vars, react/prop-types
            p: ({ node, ...props }) => <p style={{ whiteSpace: "pre-wrap" }} {...props} />,
          }}
        >
          {story}
        </Markdown>
      </div>
    </article>
  );
}

ViewStoryComponent.propTypes = { title: PropTypes.string, story: PropTypes.string };

export default ViewStoryComponent;
