
## Analytics (PostHog)

Page views and sign-ins are sent to PostHog when `VITE_POSTHOG_KEY` is set. Without it, nothing is sent.

- `VITE_POSTHOG_KEY`: your PostHog project API key (starts with `phc_`)
- `VITE_POSTHOG_HOST` (optional): `https://us.i.posthog.com` (default) or `https://eu.i.posthog.com` for an EU project

Signed-in users are identified by their account id, with username and email as person properties.
