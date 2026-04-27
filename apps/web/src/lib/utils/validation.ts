import { z } from 'zod';

export const PromptSchema = z.object({
  prompt: z.string()
    .min(10, "Prompt must be at least 10 characters long.")
    .max(2000, "Prompt cannot exceed 2000 characters."),
  connectors: z.array(z.string()).optional()
});

export type PromptData = z.infer<typeof PromptSchema>;
