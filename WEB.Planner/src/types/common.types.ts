export interface ApiResponse<T> {
  status: number;
  data: T;
}

export interface Paginated<T> {
  items: T[];
  total: number;
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
}
