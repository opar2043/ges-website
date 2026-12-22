import Link from "next/link";
import { Arrow } from "@/components/ui/bits";
import { Heading } from "@/components/ui/Heading";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
      <Heading as="h1" className="!text-5xl">Page Not Found</Heading>
      <p className="mt-5 text-lg">This page does not exist. You can find every model we list from the home page.</p>
      <Link href="/#models" className="btn btn-yellow mt-7">Find A Model <Arrow /></Link>
    </div>
  );
}
