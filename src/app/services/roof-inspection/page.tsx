import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("roof-inspection")!;

export const metadata = pageMetadata({
  title: "Roof Inspection",
  description: "A thorough roof inspection that tells you your roof's real condition — before you spend. Free inspection and written estimate.",
  path: "/services/roof-inspection",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
