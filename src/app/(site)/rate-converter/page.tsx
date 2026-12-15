import { ToolPage, toolMetadata } from "@/components/ToolPage";
import { RateConverter } from "@/components/tools/RateConverter";

export const metadata = toolMetadata("rate-converter");

export default function Page() {
  return (
    <ToolPage slug="rate-converter">
      <RateConverter />
    </ToolPage>
  );
}
