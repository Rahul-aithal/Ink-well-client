import { useDocumentTitle } from "../lib/useDocumentTitle";
import { useState } from "react";
import Button from "../components/ui/button";
import { Input, LabelInputContainer } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, PageHeader } from "../components/ui/page";

const CONTACT_EMAIL = "aithalrahul34@gmail.com";

const ContactUs = () => {
  useDocumentTitle("Contact");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  // There's no backend for this form, so open the visitor's mail app with it filled in
  // instead of pretending it was sent.
  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ subject, body: message });
    window.location.href = `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, "%20")}`;
  };

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        title="Contact us"
        description={
          <>
            Questions, ideas or bugs? Write to us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-zinc-900 underline underline-offset-4 dark:text-white">
              {CONTACT_EMAIL}
            </a>
            , or use the form below.
          </>
        }
      />

      <Card>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <LabelInputContainer>
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="What's it about?"
              required
            />
          </LabelInputContainer>
          <LabelInputContainer>
            <Label htmlFor="message">Message</Label>
            <Input
              id="message"
              type="textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us more"
              required
            />
          </LabelInputContainer>
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Opens your email app with this message.</p>
            <Button type="submit">Write email</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default ContactUs;
