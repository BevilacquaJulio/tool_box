import { ToolPageLayout } from '../components/PageShell';
import { DbVerifyTool } from '../features/db-verify/components/DbVerifyTool';

export function DbVerifyToolPage() {
  return (
    <ToolPageLayout>
      <DbVerifyTool />
    </ToolPageLayout>
  );
}
