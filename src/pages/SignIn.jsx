import { useState } from "react";
import { Link } from "react-router-dom";
import { Label } from "../components/ui/label";
import { Input, LabelInputContainer } from "../components/ui/input";
import Button from "../components/ui/button";
import AuthCard from "../components/AuthCard";
import { useDispatch } from "react-redux";
import { login } from "../store/AuthSlice";
import { useLocation, useNavigate } from "react-router";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { signIn } from "../apis/auth";
import { identifyUser } from "../lib/analytics";

export function SigninForm() {
  const navigate = useNavigate();
  const location = useLocation();
  useDocumentTitle("Sign in");
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [submissionError, setSubmissionError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = { email: "", password: "" };

    if (!email) newErrors.email = "Email is required.";
    else if (!validateEmail(email)) newErrors.email = "Enter a valid email address.";
    if (!password) newErrors.password = "Password is required.";

    setErrors(newErrors);
    if (Object.values(newErrors).some((error) => error)) return;

    setSubmitting(true);
    setSubmissionError("");
    try {
      const response = await signIn({ email, password });

      if (response.data.success) {
        // The API wraps the user in data: { user, ... }.
        const user = response.data.data?.user;
        dispatch(login({ userData: user }));
        identifyUser(user);
        setEmail("");
        setPassword("");
        navigate(location.state?.from || "/dashboard", { replace: true });
      }
    } catch (error) {
      if (error.response) {
        if (error.response.status === 401) {
          setSubmissionError("That password is wrong. Please try again.");
        } else if (error.response.status === 409) {
          setSubmissionError("No account uses that email. Check it, or sign up instead.");
        } else {
          setSubmissionError(error.response.data?.message || "Something went wrong. Please try again.");
        }
      } else {
        setSubmissionError("Couldn't reach the server. It may be waking up, so try again in a minute.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to keep writing."
      footer={
        <>
          New to InkWell?{" "}
          <Link to="/sign-up" className="font-medium text-zinc-900 underline underline-offset-4 dark:text-white">
            Create an account
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        <LabelInputContainer>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            placeholder="you@example.com"
            type="email"
            value={email}
            autoComplete="email"
            name="email"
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
            value={password}
            name="password"
            autoComplete="current-password"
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
          Sign in
        </Button>
      </form>
    </AuthCard>
  );
}
