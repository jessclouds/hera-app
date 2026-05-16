import { z } from "zod";

import { detectHarmLanguage } from "./safety";

export const postSchema = z.object({
  title: z.string().min(3, "Add a short title."),
  body: z.string().min(8, "Write a few words so mothers can support you."),
  category: z.string().min(1),
  need: z.string().min(1),
  anonymous: z.boolean(),
  warning: z.boolean(),
});

export function reviewCommunityText(title: string, body: string, need: string) {
  const combined = `${title} ${body} ${need}`;
  return {
    needsSafetyEscalation: detectHarmLanguage(combined) || need === "I need urgent support",
    shouldWarn: detectHarmLanguage(combined),
  };
}
