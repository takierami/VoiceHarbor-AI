import { Industries } from "@/components/sections/industries";
import { constructMetadata } from "@/lib/seo";
export const metadata = constructMetadata({
  title: "AI phone answering by industry",
  path: "/industries",
  description:
    "Explore example receptionist workflows for nine industries, from HVAC service calls to dental scheduling and property maintenance.",
});
export default function Directory() {
  return <Industries directory />;
}
