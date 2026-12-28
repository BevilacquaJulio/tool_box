import { ToolPageLayout } from '../components/PageShell';
import { FileConvertTool } from '../features/file-convert/components/FileConvertTool';

export function FileConvertToolPage() {
  return (
    <ToolPageLayout>
      <FileConvertTool />
    </ToolPageLayout>
  );
}
