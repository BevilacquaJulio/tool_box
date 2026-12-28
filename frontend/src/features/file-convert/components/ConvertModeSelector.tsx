import { File, Image } from '@phosphor-icons/react';

export type ConvertMode = 'images' | 'documents';

type ConvertModeSelectorProps = {
  value: ConvertMode;
  onChange: (mode: ConvertMode) => void;
  disabled?: boolean;
};

const modes = [
  { value: 'images', label: 'Imagens', icon: Image },
  { value: 'documents', label: 'Documentos', icon: File },
] as const;

export function ConvertModeSelector({ value, onChange, disabled }: ConvertModeSelectorProps) {
  return (
    <div role="group" aria-label="Modo de conversão" className="tool-tabs">
      {modes.map(({ value: mode, icon: Icon, label }) => (
        <button
          key={mode}
          type="button"
          className="focus-ring"
          aria-pressed={value === mode}
          disabled={disabled}
          onClick={() => onChange(mode)}
        >
          <Icon size={18} weight="duotone" aria-hidden="true" />
          {label}
        </button>
      ))}
    </div>
  );
}
