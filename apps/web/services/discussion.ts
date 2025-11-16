import { ErrorResponse, httpClient, HttpResponse } from "@/lib/httpclient";
import z from "zod";
import {
  createDiscussionSchema,
  discussionResponseSchema,
  discussionsResponseSchema,
} from "@repo/schema";
import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryclient";
import { useAuthState } from "@/store/auth";
import { AxiosError } from "axios";
import { toast } from "sonner";

export const getDiscussions = async (): Promise<
  z.infer<typeof discussionsResponseSchema>
> => {
  const res =
    await httpClient.get<
      HttpResponse<z.infer<typeof discussionsResponseSchema>>
    >("/discussions");

  return res.data.data;
};

export const createDiscussion = async (
  token: string,
  payload: z.infer<typeof createDiscussionSchema>
) => {
  const res = await httpClient.post<
    HttpResponse<z.infer<typeof discussionResponseSchema>>
  >("/discussions", payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data.data;
};

export const useCreateDiscussion = () => {
  const token = useAuthState((state) => state.token);

  return useMutation({
    mutationKey: ["createDiscussion"],
    mutationFn: (content: string) =>
      createDiscussion(token, {
        content: content,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["getDiscussions"],
      });
    },
    onError: (err) => {
      const errParsed = err as AxiosError;

      if (errParsed && errParsed.response?.data) {
        toast.error((errParsed.response?.data as ErrorResponse).message);
      }
    },
  });
};

export const useGetDiscussions = () => {
  return useQuery({
    queryKey: ["getDiscussions"],
    queryFn: () => getDiscussions(),
  });
};
