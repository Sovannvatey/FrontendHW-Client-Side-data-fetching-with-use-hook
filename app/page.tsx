import Cards from "@/components/Cards";
import { Button } from "@/components/ui/button";
import { CardClientList } from "@/components/CardClientList";
import fetchPost from "@/lib/data/fetchPost";
import { Angry, CircleFadingArrowUpIcon } from "lucide-react";
import Image from "next/image";
import LoadingCard from "@/components/LoadingCard";

export default function Home() {
  return (
    <div>
      <Button variant="outline" size="icon">
        <Angry />
      </Button>
      <Button variant="destructive" size="icon">
        <CircleFadingArrowUpIcon />
      </Button>
      {/* <Cards 
        userId={1}
        id={1}
        title="Sample Title សាក daphea"
        body="Sample Body"
      /> */}
      <CardClientList fetchPost={fetchPost()} />
      {/* <LoadingCard /> */}
    </div>
  );
}
