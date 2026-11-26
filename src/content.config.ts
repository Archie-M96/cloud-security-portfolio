import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const engagements = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/engagements' }),
  schema: z.object({
    title: z.string(),
    engagementType: z.enum(['WIL — Binary Bit Technology', 'Freelance SME Engagement']),
    clientSector: z.string(),
    status: z.enum(['Discovery / Baseline Audit', 'Hardening In Progress', 'Completed']),
    dateUpdated: z.string(),
    confidentialityNotice: z
      .string()
      .default('Anonymized engagement. Client identifiers, domains, and proprietary code omitted under NDA/POPIA.'),
    stack: z.array(z.string()),
    complianceFrameworks: z.array(z.string()),
    keyMetrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ),
    order: z.number().default(10),
  }),
});

export const collections = { engagements };
