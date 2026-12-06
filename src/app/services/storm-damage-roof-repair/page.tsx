import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("storm-damage-roof-repair")!;

export const metadata = pageMetadata({
  title: "Storm Damage Roof Repair",
  description: "Storm damage roof repair — inspection, emergency tarping, and documented repairs after wind, hail, and heavy storms. Free estimate.",
  path: "/services/storm-damage-roof-repair",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
