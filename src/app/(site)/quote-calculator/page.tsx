import { ToolPage, toolMetadata } from "@/components/ToolPage";
import { DocumentBuilder } from "@/components/tools/DocumentBuilder";

export const metadata = toolMetadata("quote-calculator");

export default function Page() {
  return (
    <ToolPage slug="quote-calculator">
      <DocumentBuilder kind="quote" />
    </ToolPage>
  );
}
