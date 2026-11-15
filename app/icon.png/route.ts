import Icon from "@/components/metadata/Icon";

// One favicon URL for every page, served as a static file.
export const dynamic = "force-static";

export function GET() {
  return Icon();
}
