import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("roof-leak-repair")!;

export const metadata = pageMetadata({
  title: "Roof Leak Repair",
  description:
    "Roof leak repair that fixes the real entry point — flashing, pipe boots, valleys, and lifted shingles. Free inspection, photo report, and written estimate.",
  path: "/services/roof-leak-repair",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
