import { Portfolio } from "@/components/Portfolio";
import { JsonLd } from "@/components/metadata/JsonLd";
import { portfolioMetadata } from "@/lib/metadata";
import { homeJsonLd } from "@/lib/structured-data";

export const metadata = portfolioMetadata();

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Portfolio />
    </>
  );
}
