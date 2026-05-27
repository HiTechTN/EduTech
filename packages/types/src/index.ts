export type Role = 'SUPER_ADMIN' | 'SCHOOL_ADMIN' | 'TEACHER' | 'STUDENT' | 'PARENT';

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING';

export type DifficultyLevel = 'REMEDIATION' | 'NORMAL' | 'ADVANCED';

export type FileType = 'PDF' | 'VIDEO' | 'IMAGE' | 'DOCUMENT' | 'AUDIO' | 'OTHER';

export type ProcessingStatus = 'PENDING' | 'PROCESSING' | 'INDEXED' | 'FAILED';

export type NotificationType =
  | 'ABSENCE'
  | 'GRADE_PUBLISHED'
  | 'MESSAGE'
  | 'AI_RESPONSE'
  | 'QUIZ_AVAILABLE'
  | 'EVENT'
  | 'SYSTEM'
  | 'DROPOUT_ALERT';

export type EvaluationType = 'QUIZ' | 'ASSIGNMENT' | 'EXAM' | 'TEST' | 'ORAL' | 'PROJECT';

export type JustificationStatus = 'PENDING' | 'JUSTIFIED' | 'UNJUSTIFIED';

export type AbsenceType = 'ABSENCE' | 'LATENESS' | 'EXCLUSION';

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface JWTPayload {
  sub: string;
  role: Role;
  schoolId?: string;
  tenantId?: string;
  type: 'ACCESS' | 'REFRESH';
  iat?: number;
  exp?: number;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
