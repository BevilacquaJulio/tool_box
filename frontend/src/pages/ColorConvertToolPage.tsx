import { ToolPageLayout } from '../components/PageShell';
import { ColorConvertTool } from '../features/color-convert/components/ColorConvertTool';

export function ColorConvertToolPage() {
  return (
    <ToolPageLayout>
      <ColorConvertTool />
    </ToolPageLayout>
  );
}
