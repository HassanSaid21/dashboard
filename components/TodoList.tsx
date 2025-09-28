"use client";
import { useState } from "react";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { ScrollArea } from "./ui/scroll-area";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "./ui/button";
import { CalendarHeartIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";

const TodoList = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [open, setOpen] = useState(false);
  return (
    <div className="">
      <h1 className="text-lg font-medium mb-6">Todo List </h1>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button className="w-full">
            <CalendarHeartIcon />
            {date ? format(date, "PPP") : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-auto">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
            className="rounded-md border shadow-sm"
            captionLayout="dropdown"
          />
        </PopoverContent>
      </Popover>

      {/* List */}
      <ScrollArea className="max-h-[400px] mt-10 overflow-y-auto p-4 ">
        <div className="flex flex-col gap-4">
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>{" "}
          {/* List Item */}
          <Card className="p-4">
            <div className="flex items-center gap-1  ">
              <Checkbox checked id="todo1" />
              <label htmlFor="todo1" className="text-sm text-muted-foreground">
                {" "}
                Lum dolor sit amet conse
              </label>
            </div>{" "}
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
};

export default TodoList;
