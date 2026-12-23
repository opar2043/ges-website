import { Arrow, SiteLink } from "@/components/motion/kit";
import { Heading } from "@/components/ui/Heading";

export default function NotFound() {
  return (
    <div className="site-container section-y">
      <Heading as="h1" className="!text-5xl">Page Not Found</Heading>
      <p className="mt-5 text-lg">This page does not exist. You can find every model we list from the home page.</p>
      <SiteLink href="/#models" className="btn btn-yellow mt-7">Find A Model <Arrow /></SiteLink>
    </div>
  );
}
