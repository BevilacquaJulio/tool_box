import { ToolPageLayout } from '../components/PageShell';
import { TextDiffTool } from '../features/text-diff/components/TextDiffTool';

export function TextDiffToolPage() {
  return (
    <ToolPageLayout>
      <TextDiffTool />
    </ToolPageLayout>
  );
}
