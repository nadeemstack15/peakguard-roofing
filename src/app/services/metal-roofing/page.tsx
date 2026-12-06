import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("metal-roofing")!;

export const metadata = pageMetadata({
  title: "Metal Roofing",
  description: "Long-lasting metal roofing for homes — standing-seam and metal shingles installed by experienced local professionals. Free estimate.",
  path: "/services/metal-roofing",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
