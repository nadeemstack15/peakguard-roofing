import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("roof-replacement")!;

export const metadata = pageMetadata({
  title: "Roof Replacement",
  description: "Full roof replacement by experienced local roofing professionals — tear-off, deck check, new shingles or metal, and a clean finish. Free, no-obligation estimate.",
  path: "/services/roof-replacement",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
