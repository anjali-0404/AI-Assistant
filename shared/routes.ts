import { z } from 'zod';
import { insertAnalysisSchema, analyses } from './schema';

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
  unauthorized: z.object({ message: z.string() }),
};

export const api = {
  analyze: {
    submit: {
      method: 'POST' as const,
      path: '/api/analyze' as const,
      input: z.object({
        text: z.string().min(10, "Text must be at least 10 characters long"),
      }),
      responses: {
        200: z.object({
          biasScore: z.number(),
          detectedBiases: z.array(z.object({
            type: z.string(),
            explanation: z.string(),
            affectedGroup: z.string().optional(),
            highlight: z.string().optional(),
          })),
          rewrittenVersions: z.object({
            neutral: z.string(),
            inclusive: z.string(),
            professional: z.string(),
          }),
        }),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
        500: errorSchemas.internal,
      },
    },
  },
  analyses: {
    list: {
      method: 'GET' as const,
      path: '/api/analyses' as const,
      responses: {
        200: z.array(z.custom<typeof analyses.$inferSelect>()),
        401: errorSchemas.unauthorized,
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/analyses/:id' as const,
      responses: {
        200: z.custom<typeof analyses.$inferSelect>(),
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type AnalyzeInput = z.infer<typeof api.analyze.submit.input>;
export type AnalyzeResponse = z.infer<typeof api.analyze.submit.responses[200]>;
export type AnalysisListResponse = z.infer<typeof api.analyses.list.responses[200]>;
