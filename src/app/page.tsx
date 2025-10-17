import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";
import { cn } from "@/lib/utils";

const Page = async () => {
  const users = await prisma.user.findMany();
  return (
    <div className="min-h-screen min-w-screen flex items-center justify-center">
      <Button variant="outline">click me</Button>
    </div>
  );
};

export default Page;
