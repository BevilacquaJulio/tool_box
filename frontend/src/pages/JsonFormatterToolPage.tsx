import { ToolPageLayout } from '../components/PageShell';
import { JsonFormatterTool } from '../features/json-formatter/components/JsonFormatterTool';

export function JsonFormatterToolPage() {
  return (
    <ToolPageLayout>
      <JsonFormatterTool />
    </ToolPageLayout>
  );
}
