import { ToolPageLayout } from '../components/PageShell';
import { QrCodeTool } from '../features/qrcode/components/QrCodeTool';

export function QrCodeToolPage() {
  return (
    <ToolPageLayout>
      <QrCodeTool />
    </ToolPageLayout>
  );
}
