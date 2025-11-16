import Navbar from "@/components/common/navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function Home() {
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
        <div className="flex flex-row space-x-4">
          <div className="flex flex-col w-64 h-auto rounded-sm px-2">
            <div className="w-full h-full bg-red-300 rounded-sm flex flex-col justify-center items-center text-2xl">
              U
            </div>
            <div className="text-center">Username</div>
          </div>
          <div className="flex flex-col gap-2">
            <div>19.12.2025</div>
            <div>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Id unde
              voluptas a doloribus similique excepturi corrupti, modi, rerum
              iste voluptatem repudiandae praesentium tenetur quis consequuntur.
              Possimus, rem veritatis? Alias, animi.
            </div>
            <div className="flex justify-end">
              <Button>Button</Button>
            </div>
          </div>
        </div>
        <div className="flex flex-row space-x-4 ml-10">
          <div className="flex flex-col w-64 h-auto rounded-sm px-2">
            <div className="w-full h-full bg-red-300 rounded-sm flex flex-col justify-center items-center text-2xl">
              U
            </div>
            <div className="text-center">Username</div>
          </div>
          <div className="flex flex-col gap-2">
            <div>19.12.2025</div>
            <div>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Id unde
              voluptas a doloribus similique excepturi corrupti, modi, rerum
              iste voluptatem repudiandae praesentium tenetur quis consequuntur.
              Possimus, rem veritatis? Alias, animi.
            </div>
            <div className="flex justify-end">
              <Button>Button</Button>
            </div>
          </div>
        </div>
        <div className="flex flex-row space-x-4 ml-20">
          <div className="flex flex-col w-64 h-auto rounded-sm px-2">
            <div className="w-full h-full bg-red-300 rounded-sm flex flex-col justify-center items-center text-2xl">
              U
            </div>
            <div className="text-center">Username</div>
          </div>
          <div className="flex flex-col gap-2">
            <div>19.12.2025</div>
            <div>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Id unde
              voluptas a doloribus similique excepturi corrupti, modi, rerum
              iste voluptatem repudiandae praesentium tenetur quis consequuntur.
              Possimus, rem veritatis? Alias, animi.
            </div>
            <div className="flex justify-end">
              <Button>Button</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
