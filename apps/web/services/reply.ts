import { ErrorResponse, httpClient, HttpResponse } from "@/lib/httpclient";
import { queryClient } from "@/lib/queryclient";
import { useAuthState } from "@/store/auth";
import { createReplySchema, ReplyResponse } from "@repo/schema";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";
import z from "zod";

export const getRepliesByDiscussionId = async (id: number) => {
  const result = await httpClient.get<HttpResponse<ReplyResponse[]>>(
    `/discussions/${id}/replies`
  );

  return result.data.data;
};

export const createReply = async (
  id: number,
  token: string,
  data: z.infer<typeof createReplySchema>
) => {
  const result = await httpClient.post<HttpResponse<ReplyResponse>>(
    `/discussions/${id}/replies`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return result.data.data;
};

export const useCreateReply = () => {
  const token = useAuthState((state) => state.token);

  return useMutation({
    mutationKey: ["createReply"],
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: z.infer<typeof createReplySchema>;
    }) => createReply(id, token, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["getRepliesOfDiscussions", data.discussionId],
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

export const useRepliesOfDiscussion = (id: number) => {
  return useQuery({
    queryKey: ["getRepliesOfDiscussions", id],
    queryFn: () => getRepliesByDiscussionId(id),
    enabled: !!id,
  });
};
