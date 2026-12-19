import { useDocumentTitle } from "../lib/useDocumentTitle";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUser, updateEmail, updatePassword, updateUsername } from "../apis/user";
import Button from "../components/ui/button";
import { Input, LabelInputContainer } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, PageHeader } from "../components/ui/page";
import { createToast } from "../lib/utils";
import { changeTheme } from "../store/ThemeSlice";

// One account field with its own Change / Save / Cancel.
function EditableField({ id, label, type = "text", value, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);

  useEffect(() => setDraft(value), [value]);

  const save = async () => {
    if (!draft.trim() || draft === value) return setEditing(false);
    setSaving(true);
    const ok = await onSave(draft.trim());
    setSaving(false);
    if (ok) setEditing(false);
  };

  return (
    <div className="flex flex-col gap-2 border-b border-zinc-100 py-4 last:border-0 dark:border-zinc-800 sm:flex-row sm:items-end">
      <LabelInputContainer className="flex-1">
        <Label htmlFor={id}>{label}</Label>
        <Input
          id={id}
          type={type}
          value={editing ? draft : value}
          disabled={!editing}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && save()}
        />
      </LabelInputContainer>
      {editing ? (
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => { setDraft(value); setEditing(false); }} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={save} loading={saving}>
            Save
          </Button>
        </div>
      ) : (
        <Button variant="empty" onClick={() => setEditing(true)}>
          Change
        </Button>
      )}
    </div>
  );
}

EditableField.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  value: PropTypes.string.isRequired,
  onSave: PropTypes.func.isRequired,
};

function UserSettings() {
  useDocumentTitle("Settings");
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await getUser();
        if (response.data.success) {
          setUsername(response.data.data.username || "");
          setEmail(response.data.data.email || "");
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        createToast("Couldn't load your account details", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  const saveUsername = async (next) => {
    try {
      const response = await updateUsername(next);
      if (response.data.success) {
        setUsername(next);
        createToast("Username updated", "success");
        return true;
      }
    } catch (error) {
      createToast(error.response?.data?.message || "Couldn't update your username", "error");
    }
    return false;
  };

  const saveEmail = async (next) => {
    try {
      const response = await updateEmail(next);
      if (response.data.success) {
        setEmail(next);
        createToast("Email updated", "success");
        return true;
      }
    } catch (error) {
      createToast(error.response?.data?.message || "Couldn't update your email", "error");
    }
    return false;
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setSavingPassword(true);
    try {
      await updatePassword(currentPassword, newPassword);
      createToast("Password updated", "success");
      setCurrentPassword("");
      setNewPassword("");
      setIsChangingPassword(false);
    } catch (error) {
      createToast(error.response?.data?.message || "Couldn't update your password", "error");
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Settings" description="Manage your account and preferences." />

      <div className="flex flex-col gap-6">
        <Card>
          <h2 className="text-lg font-semibold">Account</h2>
          {loading ? (
            <div className="mt-4 flex flex-col gap-3">
              <div className="h-10 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800" />
              <div className="h-10 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800" />
            </div>
          ) : (
            <div className="mt-2">
              <EditableField id="username" label="Username" value={username} onSave={saveUsername} />
              <EditableField id="email" label="Email" type="email" value={email} onSave={saveEmail} />
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">Password</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Change the password you sign in with.</p>
            </div>
            {!isChangingPassword && (
              <Button variant="empty" onClick={() => setIsChangingPassword(true)}>
                Change
              </Button>
            )}
          </div>

          {isChangingPassword && (
            <form onSubmit={handlePasswordSubmit} className="mt-4 flex flex-col gap-4">
              <LabelInputContainer>
                <Label htmlFor="current-password">Current password</Label>
                <Input
                  id="current-password"
                  type="password"
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                />
              </LabelInputContainer>
              <LabelInputContainer>
                <Label htmlFor="new-password">New password</Label>
                <Input
                  id="new-password"
                  type="password"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </LabelInputContainer>
              <div className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setIsChangingPassword(false);
                    setCurrentPassword("");
                    setNewPassword("");
                  }}
                  disabled={savingPassword}
                >
                  Cancel
                </Button>
                <Button type="submit" loading={savingPassword}>
                  Update password
                </Button>
              </div>
            </form>
          )}
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">Appearance</h2>
          <label className="mt-4 flex cursor-pointer items-center justify-between gap-3">
            <span className="text-sm text-zinc-700 dark:text-zinc-300">Dark mode</span>
            <input
              type="checkbox"
              role="switch"
              checked={theme === "dark"}
              onChange={() => dispatch(changeTheme())}
              className="peer sr-only"
            />
            <span
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-zinc-400 ${
                theme === "dark" ? "bg-white" : "bg-zinc-300"
              }`}
              aria-hidden="true"
            >
              <span
                className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full shadow transition-transform ${
                  theme === "dark" ? "translate-x-5 bg-zinc-900" : "translate-x-0 bg-white"
                }`}
              />
            </span>
          </label>
        </Card>
      </div>
    </div>
  );
}

export default UserSettings;
