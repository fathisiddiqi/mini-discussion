import { ErrorResponse, httpClient, HttpResponse } from "@/lib/httpclient";
import { useAuthState } from "@/store/auth";
import { authResponseSchema, loginSchema, registerSchema } from "@repo/schema";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";
import z from "zod";

export const login = async (
  data: z.infer<typeof loginSchema>
): Promise<z.infer<typeof authResponseSchema>> => {
  const res = await httpClient.post<
    HttpResponse<z.infer<typeof authResponseSchema>>
  >("/auth/login", data);

  return res.data.data;
};

export const register = async (
  data: z.infer<typeof registerSchema>
): Promise<z.infer<typeof authResponseSchema>> => {
  const res = await httpClient.post<
    HttpResponse<z.infer<typeof authResponseSchema>>
  >("/auth/register", data);

  return res.data.data;
};

export const useRegister = () => {
  const setToken = useAuthState((state) => state.setToken);

  return useMutation({
    mutationKey: ["register"],
    mutationFn: (data: z.infer<typeof registerSchema>) => register(data),
    onSuccess: (data) => {
      setToken(data.token);
    },
    onError: (err) => {
      const errParsed = err as AxiosError;

      if (errParsed && errParsed.response?.data) {
        toast.error((errParsed.response?.data as ErrorResponse).message);
      }
    },
  });
};

export const useLogin = () => {
  const setToken = useAuthState((state) => state.setToken);

  return useMutation({
    mutationKey: ["login"],
    mutationFn: (data: z.infer<typeof loginSchema>) => login(data),
    onSuccess: (data) => {
      setToken(data.token);
    },
    onError: (err) => {
      const errParsed = err as AxiosError;

      if (errParsed && errParsed.response?.data) {
        toast.error((errParsed.response?.data as ErrorResponse).message);
      }
    },
  });
};
