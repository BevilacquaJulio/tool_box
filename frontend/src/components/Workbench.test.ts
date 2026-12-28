// @vitest-environment jsdom
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { tools } from '../config/tools';
import { ToolCatalog } from '../features/home/components/ToolCatalog';
import { WorkbenchPreferencesProvider } from '../hooks/useWorkbenchPreferences';
import { ToolCard } from './ToolCard';

describe('Painel de ferramentas', () => {
  it('mantém todas as ferramentas acessíveis, com busca e favoritos', () => {
    const panel = document.createElement('div');
    panel.innerHTML = renderToStaticMarkup(
      h(MemoryRouter, {}, h(WorkbenchPreferencesProvider, { children: h(ToolCatalog) })),
    );
    expect(panel.querySelector('h1')?.textContent).toMatch(/ferramentas/i);
    expect(panel.querySelector('input[type="search"]')).not.toBeNull();
    for (const tool of tools) {
      expect(panel.querySelector(`a[href="${tool.path}"]`)?.textContent).toContain(tool.title);
      expect(panel.querySelector(`button[aria-label="Fixar ${tool.title}"]`)).not.toBeNull();
    }
  });

  it.each([true, false])(
    'preserva o link e omite detalhes de infraestrutura na lista e na grade (%s)',
    (compact) => {
      const tool = tools.find((entry) => entry.id === 'db-verify')!;
      const markup = renderToStaticMarkup(h(MemoryRouter, {}, h(ToolCard, { tool, compact })));
      expect(markup).toContain(tool.path);
      expect(markup).not.toMatch(/API interna|>API<|Alt\+/);
    },
  );
});
