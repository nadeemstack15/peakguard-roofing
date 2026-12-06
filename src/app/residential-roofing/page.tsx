import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("residential-roofing")!;

export const metadata = pageMetadata({
  title: "Residential Roofing",
  description: "Residential roofing for single-family homes, townhouses, and multi-family properties — repair, replacement, and installation. Free estimate.",
  path: "/residential-roofing",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
