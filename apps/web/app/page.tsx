"use client";

import Navbar from "@/components/common/navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getInitials } from "@/lib/utils";
import { useGetDiscussions } from "@/services/discussion";
import { format } from "date-fns";

export default function Home() {
  const { data: discussions } = useGetDiscussions();

  return (
    <div className="flex flex-col gap-10">
      <Navbar />

      <div className="mx-auto w-3/4 space-y-4">
        <div>What are you thinking?</div>
        <Textarea />
        <div className="flex flex-row justify-end">
          <Button className="">Submit</Button>
        </div>
      </div>

      <div className="mx-auto w-3/4 space-y-8">
        {discussions?.map((discusion) => (
          <DiscussionCard
            key={discusion.id}
            id={discusion.id}
            createdByName={discusion.createdBy.name}
            createdAt={discusion.createdAt}
            content={discusion.content}
          />
        ))}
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
  return (
    <div className="flex flex-row space-x-4 border py-6 rounded-md">
      <div className="flex flex-col w-64 h-auto rounded-sm px-2">
        <div className="w-full h-full bg-red-300 rounded-sm flex flex-col justify-center items-center text-2xl">
          {getInitials(createdByName)}
        </div>
        <div className="text-center">{createdByName}</div>
      </div>
      <div className="flex flex-col gap-2 w-full">
        <div>{format(new Date(createdAt), "dd.MM.yyyy 'a' HH:mm")}</div>
        <div>{content}</div>
        <div className="flex justify-start">
          <Button variant="outline" className="cursor-pointer">
            Reply
          </Button>
        </div>
      </div>
    </div>
  );
};
