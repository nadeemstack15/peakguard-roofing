import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("roof-installation")!;

export const metadata = pageMetadata({
  title: "Roof Installation",
  description: "New roof installation for new builds and additions — the full system installed to specification. Free, no-obligation estimate from local professionals.",
  path: "/services/roof-installation",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
