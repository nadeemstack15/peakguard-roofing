import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("roof-replacement")!;

export const metadata = pageMetadata({
  title: "Roof Replacement",
  description: "Roof replacement by experienced local roofing professionals — tear-off, deck check, new shingles or metal, clean finish. Free estimate.",
  path: "/services/roof-replacement",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
