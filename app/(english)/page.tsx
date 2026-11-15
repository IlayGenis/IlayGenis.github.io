import { Portfolio } from "@/components/Portfolio";
import { JsonLd } from "@/components/metadata/JsonLd";
import { homeJsonLd } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Portfolio />
    </>
  );
}
