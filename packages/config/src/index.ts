export const appConfig = {
  name: 'Don Bosco Connect',
  description: 'Plateforme éducative collaborative',
  url: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000',
  wsUrl: process.env.NEXT_PUBLIC_WS_URL ?? 'http://localhost:8000',
  version: '1.0.0',
} as const;

export const paginationConfig = {
  defaultPageSize: 20,
  maxPageSize: 100,
} as const;

export const uploadConfig = {
  maxFileSize: 200 * 1024 * 1024,
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  allowedDocumentTypes: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ],
} as const;

export const authConfig = {
  accessTokenExpiry: 15 * 60,
  refreshTokenExpiry: 7 * 24 * 60 * 60,
  maxLoginAttempts: 5,
  lockoutDuration: 15 * 60,
  passwordMinLength: 8,
  bcryptRounds: 12,
} as const;

export const aiConfig = {
  maxConcurrentSessions: 10,
  maxTokensPerSession: 2000,
  dailyTokenLimit: 10000,
  ragTopK: 5,
  similarityThreshold: 0.7,
  chunkSize: 512,
  chunkOverlap: 64,
} as const;

export const cacheConfig = {
  defaultTTL: 60 * 5,
  longTTL: 60 * 60,
  sessionTTL: 60 * 30,
} as const;
