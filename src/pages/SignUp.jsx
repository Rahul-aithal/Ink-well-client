import { useDocumentTitle } from "../lib/useDocumentTitle";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Label } from "../components/ui/label";
import { Input, LabelInputContainer } from "../components/ui/input";
import Button from "../components/ui/button";
import AuthCard from "../components/AuthCard";
import { useNavigate } from "react-router";
import { signUp } from "../apis/auth";
import { createToast } from "../lib/utils";

export function SignupForm() {
  useDocumentTitle("Sign up");
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ userName: "", email: "", password: "" });
  const [submissionError, setSubmissionError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = { userName: "", email: "", password: "" };

    if (!userName.trim()) newErrors.userName = "Username is required.";
    if (!email) newErrors.email = "Email is required.";
    else if (!validateEmail(email)) newErrors.email = "Enter a valid email address.";
    if (!password) newErrors.password = "Password is required.";

    setErrors(newErrors);
    if (Object.values(newErrors).some((error) => error)) return;

    setSubmitting(true);
    setSubmissionError("");
    try {
      const response = await signUp({ username: userName.trim(), email, password });
      if (response.data.success) {
        createToast("Account created. Sign in to start writing.", "success");
        navigate("/sign-in");
      }
    } catch (error) {
      if (error.response?.data) {
        setSubmissionError(error.response.data.message || "Something went wrong. Please try again.");
      } else {
        setSubmissionError("Couldn't reach the server. It may be waking up, so try again in a minute.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Create your account"
      subtitle="Sign up with your email to start writing stories."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/sign-in" className="font-medium text-zinc-900 underline underline-offset-4 dark:text-white">
            Sign in
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        <LabelInputContainer>
          <Label htmlFor="user-name">Username</Label>
          <Input
            id="user-name"
            placeholder="tyler"
            type="text"
            autoComplete="username"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            aria-invalid={!!errors.userName}
          />
          {errors.userName && <p className="text-xs text-red-600 dark:text-red-400">{errors.userName}</p>}
        </LabelInputContainer>
        <LabelInputContainer>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            placeholder="you@example.com"
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="text-xs text-red-600 dark:text-red-400">{errors.email}</p>}
        </LabelInputContainer>
        <LabelInputContainer>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            placeholder="••••••••"
            type="password"
            name="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
          />
          {errors.password && <p className="text-xs text-red-600 dark:text-red-400">{errors.password}</p>}
        </LabelInputContainer>

        {submissionError && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300" role="alert">
            {submissionError}
          </p>
        )}

        <Button type="submit" className="mt-2 w-full" loading={submitting}>
          Create account
        </Button>
      </form>
    </AuthCard>
  );
}
