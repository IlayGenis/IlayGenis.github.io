import { Cv } from "@/components/Cv";
import { JsonLd } from "@/components/metadata/JsonLd";
import { cvMetadata } from "@/lib/metadata";
import { cvJsonLd } from "@/lib/structured-data";

export const metadata = cvMetadata();

export default function CvPage() {
  return (
    <>
      <JsonLd data={cvJsonLd()} />
      <Cv />
    </>
  );
}
