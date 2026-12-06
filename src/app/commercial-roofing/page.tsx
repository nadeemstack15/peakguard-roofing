import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("commercial-roofing")!;

export const metadata = pageMetadata({
  title: "Commercial Roofing",
  description: "Commercial roofing for flat and low-slope roofs — TPO, EPDM, modified bitumen, and metal systems for businesses. Free estimate.",
  path: "/commercial-roofing",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
