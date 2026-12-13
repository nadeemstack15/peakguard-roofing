import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("gutter-installation")!;

export const metadata = pageMetadata({
  title: "Gutter Installation",
  description:
    "Seamless gutter installation, gutter replacement, downspouts, and gutter guards — sized for your roof and rainfall. Free inspection and itemized written estimate.",
  path: "/services/gutter-installation",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
