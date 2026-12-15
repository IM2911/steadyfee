import { ToolPage, toolMetadata } from "@/components/ToolPage";
import { RetainerCalculator } from "@/components/tools/RetainerCalculator";

export const metadata = toolMetadata("retainer-calculator");

export default function Page() {
  return (
    <ToolPage slug="retainer-calculator">
      <RetainerCalculator />
    </ToolPage>
  );
}
