"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Feedback = { error: boolean; text: string };
const retryMessage = "Không thể xử lý yêu cầu. Vui lòng thử lại.";

export function useProfileMutation() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>();

  async function mutate(path: string, options: RequestInit, message: string) {
    if (pending) return false;
    setPending(true);
    setFeedback(undefined);
    try {
      const response = await fetch(path, options);
      if (!response.ok) {
        const result = await response.json();
        setFeedback({ error: true, text: result.error ?? retryMessage });
        return false;
      }
      setFeedback({ error: false, text: message });
      router.refresh();
      return true;
    } catch {
      setFeedback({ error: true, text: retryMessage });
      return false;
    } finally {
      setPending(false);
    }
  }

  return {
    pending,
    feedback,
    mutate,
    clearFeedback: () => setFeedback(undefined),
  };
}

export function MutationFeedback({ feedback }: { feedback?: Feedback }) {
  if (!feedback) return null;
  if (feedback.error)
    return (
      <p role="alert" className="text-destructive text-sm">
        {feedback.text}
      </p>
    );
  return (
    <p role="status" className="text-muted-foreground text-sm">
      {feedback.text}
    </p>
  );
}
