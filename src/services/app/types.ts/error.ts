export interface IApiError {
  message: string
  status: number
}

export class ApiError extends Error implements IApiError {
  constructor(message: string, public status: number) {
    super(message);
  }
}