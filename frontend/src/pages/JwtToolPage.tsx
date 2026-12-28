import { ToolPageLayout } from '../components/PageShell';
import { JwtTool } from '../features/jwt/components/JwtTool';

export function JwtToolPage() {
  return (
    <ToolPageLayout>
      <JwtTool />
    </ToolPageLayout>
  );
}
