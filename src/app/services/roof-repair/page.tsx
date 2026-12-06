import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("roof-repair")!;

export const metadata = pageMetadata({
  title: "Roof Repair",
  description: "Targeted roof repairs for leaks, missing shingles, and flashing failures. A local roofer finds the cause and fixes it right. Free inspection and estimate.",
  path: "/services/roof-repair",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
