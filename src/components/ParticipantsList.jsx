import PropTypes from "prop-types";

const ParticipantsList = ({ owners = [] }) => {
  // Owners can arrive as full user objects or as bare ids.
  const named = owners.filter((owner) => owner?.username);

  return (
    <section className="w-full">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Co-writers
      </h2>
      {named.length > 0 ? (
        <ul className="mt-3 flex flex-col gap-2">
          {named.map((owner) => (
            <li key={owner._id || owner.username} className="flex items-center gap-2 text-sm">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-200 text-xs font-semibold uppercase text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200">
                {owner.username.slice(0, 1)}
              </span>
              {owner.username}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          {owners.length > 0
            ? `${owners.length} co-writer${owners.length === 1 ? "" : "s"}`
            : "No co-writers yet."}
        </p>
      )}
    </section>
  );
};

ParticipantsList.propTypes = { owners: PropTypes.array };

export default ParticipantsList;
