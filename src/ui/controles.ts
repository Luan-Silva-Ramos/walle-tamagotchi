/**
 * Camada de interface. REGRA DA FACADE: este arquivo só conhece a WallEAppFacade.
 * Repare nos imports: nada de robô, comandos ou estratégias.
 */
import type { AccessoryId, StrategyId } from '../core/types';
import type { WallEAppFacade } from '../patterns/9-facade/WallEAppFacade';

export function ligarControles(raiz: Document, app: WallEAppFacade): void {
  const acoes: Record<string, () => void> = {
    compactar: () => app.compactarLixo(),
    recarregar: () => app.recarregar(),
    reparar: () => app.reparar(),
    desfazer: () => app.desfazer(),
    reiniciar: () => app.reiniciar(),
    som: () => app.alternarSom(),
    relogio: () => app.alternarRelogio(),
    limpar: () => app.limparRaioX(),
  };

  raiz.addEventListener('click', (evento) => {
    const botao = (evento.target as Element).closest('button');
    if (!botao) return;
    const { acao, estrategia, acessorio } = botao.dataset;
    if (acao) acoes[acao]?.();
    if (estrategia) app.selecionarEstrategia(estrategia as StrategyId);
    if (acessorio) app.equiparAcessorio(acessorio as AccessoryId);
  });
}
