import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("hail-damage-roof-repair")!;

export const metadata = pageMetadata({
  title: "Hail Damage Roof Repair",
  description: "Hail damage roof repair — a trained inspection finds bruised shingles and granule loss, with documented repair or replacement. Free estimate.",
  path: "/services/hail-damage-roof-repair",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
