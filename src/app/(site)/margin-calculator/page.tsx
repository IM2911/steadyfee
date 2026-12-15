import { ToolPage, toolMetadata } from "@/components/ToolPage";
import { MarginCalculator } from "@/components/tools/MarginCalculator";

export const metadata = toolMetadata("margin-calculator");

export default function Page() {
  return (
    <ToolPage slug="margin-calculator">
      <MarginCalculator />
    </ToolPage>
  );
}
