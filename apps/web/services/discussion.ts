import { httpClient, HttpResponse } from "@/lib/httpclient";
import z from "zod";
import {
  createDiscussionSchema,
  discussionResponseSchema,
  discussionsResponseSchema,
} from "@repo/schema";
import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryclient";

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
  payload: z.infer<typeof createDiscussionSchema>
) => {
  const res = await httpClient.post<
    HttpResponse<z.infer<typeof discussionResponseSchema>>
  >("/discussions", payload, {
    headers: {
      Authorization: `Bearer ${window.localStorage.getItem("authToken")}`,
    },
  });

  return res.data.data;
};

export const useCreateDiscussion = () => {
  return useMutation({
    mutationKey: ["createDiscussion"],
    mutationFn: (content: string) =>
      createDiscussion({
        content: content,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["getDiscussions"],
      });
    },
  });
};

export const useGetDiscussions = () => {
  return useQuery({
    queryKey: ["getDiscussions"],
    queryFn: () => getDiscussions(),
  });
};
