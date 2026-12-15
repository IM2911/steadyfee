import { ToolPage, toolMetadata } from "@/components/ToolPage";
import { RateCalculator } from "@/components/tools/RateCalculator";

export const metadata = toolMetadata("freelance-rate-calculator");

export default function Page() {
  return (
    <ToolPage slug="freelance-rate-calculator">
      <RateCalculator />
    </ToolPage>
  );
}
