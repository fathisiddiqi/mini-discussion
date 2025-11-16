import axios from "axios";

export const httpClient = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1`,
});

export type HttpResponse<TData> = {
  err: string;
  message: string;
  items: object;
  data: TData;
};

export type ErrorResponse = {
  err: string;
  message: string;
  items: object;
};
