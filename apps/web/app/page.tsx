"use client";

import Navbar from "@/components/common/navbar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { getInitials } from "@/lib/utils";
import { useCreateDiscussion, useGetDiscussions } from "@/services/discussion";
import { useCreateReply, useRepliesOfDiscussion } from "@/services/reply";
import { useAuthState } from "@/store/auth";
import { ReplyResponse } from "@repo/schema";
import { format } from "date-fns";
import { useState } from "react";

export default function Home() {
  const { data: discussions } = useGetDiscussions();
  const [content, setContent] = useState<string>("");
  const createDiscussion = useCreateDiscussion();
  const token = useAuthState((state) => state.token);

  const handleCreateDiscussion = () => {
    createDiscussion.mutate(content, {
      onSuccess: () => {
        setContent("");
      },
    });
  };

  return (
    <div className="flex flex-col gap-10 pb-20">
      <Navbar />

      <div className="mx-auto w-3/4 space-y-4">
        <div>What are you thinking?</div>
        <Textarea
          placeholder="create discussion threads here..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
        />
        {token && (
          <div className="flex flex-row justify-end">
            <Button onClick={handleCreateDiscussion} className="cursor-pointer">
              Submit
            </Button>
          </div>
        )}
      </div>

      <div className="mx-auto w-3/4 space-y-8">
        {discussions && discussions?.length > 0 ? (
          discussions?.map((discusion) => (
            <DiscussionCard
              key={discusion.id}
              id={discusion.id}
              createdByName={discusion.createdBy.name}
              createdAt={discusion.createdAt}
              content={discusion.content}
            />
          ))
        ) : (
          <div className="text-center pt-20">
            No discussion provided. Please create a new threads for start
            discussion!
          </div>
        )}
      </div>
    </div>
  );
}

const DiscussionCard = ({
  id,
  createdByName,
  createdAt,
  content,
}: {
  id: number;
  createdByName: string;
  createdAt: number;
  content: string;
}) => {
  const { data: replies } = useRepliesOfDiscussion(id);
  const createReply = useCreateReply();
  const token = useAuthState((state) => state.token);
  const [isCommenting, setIsCommenting] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  const handleCreateReply = () => {
    createReply.mutate(
      {
        id,
        data: {
          message: message,
        },
      },
      {
        onSuccess: () => {
          setIsCommenting(false);
          setMessage("");
        },
      }
    );
  };

  return (
    <>
      <div className="flex flex-row space-x-4 border py-6 rounded-md">
        <div className="flex flex-col w-48 h-28 rounded-sm px-2 justify-betwen">
          <div className="w-full h-full bg-red-300 rounded-sm flex flex-col justify-center items-center text-2xl">
            {getInitials(createdByName)}
          </div>
          <div className="text-center">{createdByName}</div>
        </div>
        <div className="flex flex-col gap-2 w-full">
          <div>{format(new Date(createdAt), "dd.MM.yyyy 'a' HH:mm")}</div>
          <div>{content}</div>
          {token && (
            <div className="flex justify-start">
              <Button
                variant="outline"
                className="cursor-pointer"
                onClick={() => setIsCommenting(!isCommenting)}
              >
                Reply
              </Button>
            </div>
          )}
        </div>
      </div>
      {isCommenting && (
        <div className="mx-auto w-full space-y-4">
          <Textarea
            placeholder="reply thread here..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <div className="flex flex-row justify-end">
            <Button className="cursor-pointer" onClick={handleCreateReply}>
              Reply
            </Button>
          </div>
        </div>
      )}
      {replies &&
        replies.map((reply) => (
          <ReplyTreeCard
            key={reply.id}
            id={reply.id}
            discussionId={id}
            message={reply.message}
            createdByName={reply.createdBy.name}
            createdAt={reply.createdAt}
            replies={reply.replies}
          />
        ))}

      <Separator />
    </>
  );
};

const ReplyTreeCard = ({
  id,
  discussionId,
  createdByName,
  createdAt,
  message,
  replies,
  initialMargin = 16,
}: {
  id: number;
  discussionId: number;
  createdByName: string;
  createdAt: number;
  message: string;
  replies?: ReplyResponse[];
  initialMargin?: number;
}) => {
  const token = useAuthState((state) => state.token);
  const [isCommenting, setIsCommenting] = useState<boolean>(false);
  const createReply = useCreateReply();

  const [newMessage, setNewMessage] = useState<string>("");

  const handleCreateReply = () => {
    createReply.mutate(
      {
        id: discussionId,
        data: {
          message: newMessage,
          parentId: id,
        },
      },
      {
        onSuccess: () => {
          setIsCommenting(false);
          setNewMessage("");
        },
      }
    );
  };

  return (
    <>
      <div
        style={{
          marginLeft: initialMargin,
        }}
        className={"flex flex-row space-x-4 border py-6 rounded-md"}
      >
        <div className="flex flex-col w-48 h-28 rounded-sm px-2">
          <div className="w-full h-full bg-red-300 rounded-sm flex flex-col justify-center items-center text-2xl">
            {getInitials(createdByName)}
          </div>
          <div className="text-center">{createdByName}</div>
        </div>
        <div className="flex flex-col gap-2 w-full">
          <div>{format(new Date(createdAt), "dd.MM.yyyy 'a' HH:mm")}</div>
          <div>{message}</div>
          {token && (
            <div className="flex justify-start">
              <Button
                variant="outline"
                className="cursor-pointer"
                onClick={() => setIsCommenting(!isCommenting)}
              >
                Reply
              </Button>
            </div>
          )}
        </div>
      </div>

      {isCommenting && (
        <div
          style={{
            marginLeft: initialMargin,
          }}
          className="mx-auto w-full space-y-4"
        >
          <Textarea
            placeholder="reply thread here..."
            value={newMessage}
            onChange={(event) => setNewMessage(event.target.value)}
          />
          <div className="flex flex-row justify-end">
            <Button className="cursor-pointer" onClick={handleCreateReply}>
              Reply
            </Button>
          </div>
        </div>
      )}

      {replies &&
        replies.map((reply) => (
          <ReplyTreeCard
            key={reply.id}
            id={reply.id}
            discussionId={discussionId}
            message={reply.message}
            createdByName={reply.createdBy.name}
            createdAt={createdAt}
            replies={reply.replies}
            initialMargin={initialMargin + initialMargin}
          />
        ))}
    </>
  );
};
