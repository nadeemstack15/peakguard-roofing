import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("flat-roofing")!;

export const metadata = pageMetadata({
  title: "Flat Roofing",
  description:
    "Flat roof repair and replacement — TPO, EPDM, modified bitumen, and coatings for homes and commercial buildings. Free inspection and itemized written estimate.",
  path: "/services/flat-roofing",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
