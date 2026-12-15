import { ToolPage, toolMetadata } from "@/components/ToolPage";
import { DocumentBuilder } from "@/components/tools/DocumentBuilder";

export const metadata = toolMetadata("invoice-generator");

export default function Page() {
  return (
    <ToolPage slug="invoice-generator">
      <DocumentBuilder kind="invoice" />
    </ToolPage>
  );
}
