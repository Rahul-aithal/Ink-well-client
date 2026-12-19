import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { toast } from "react-toastify";

export function cn(...inputs) {
  return twMerge(clsx(...inputs));
}

export function createToast(contents, type = "default", theme) {
  const currentTheme =
    theme || (document.documentElement.classList.contains("dark") ? "dark" : "light");
  return toast(contents, {
    type,
    closeButton: true,
    position: "top-center",
    theme: currentTheme,
  });
}
