/** Implementação concreta de IRenderer: a única classe que desenha o estado do robô no DOM. */
import type { RobotSnapshot } from '../../core/types';
import type { IRenderer } from './contracts';

export class DomRenderer implements IRenderer {
  constructor(private readonly raiz: Document) {}

  private el<T extends Element = HTMLElement>(seletor: string): T {
    const elemento = this.raiz.querySelector<T>(seletor);
    if (!elemento) throw new Error(`Elemento não encontrado: ${seletor}`);
    return elemento;
  }

  renderizar(s: RobotSnapshot): void {
    // A aparência vem do STATE; o CSS apenas reage a estas variáveis.
    const palco = this.el('#palco');
    palco.dataset.estado = s.estadoId;
    palco.style.setProperty('--olho-inclinacao', `${s.aparencia.inclinacaoOlhos}deg`);
    palco.style.setProperty('--palpebra', String(s.aparencia.palpebras));
    palco.style.setProperty('--cor-olhos', s.aparencia.corOlhos);

    this.el('#estado-nome').textContent = s.estadoNome;
    this.el('#cubos').textContent = String(s.cubos);
    this.medidor('bateria', s.bateria, '%');
    this.medidor('temperatura', s.temperatura, '°');
    this.medidor('integridade', s.integridade, '%');

    // DECORATOR: cada acessório equipado torna visível um grupo do SVG.
    const acessorios: string[] = s.acessorios;
    this.raiz.querySelectorAll<SVGElement>('[data-peca]').forEach((peca) => {
      peca.classList.toggle('equipada', acessorios.includes(peca.dataset.peca!));
    });
    this.raiz.querySelectorAll<HTMLElement>('[data-acessorio]').forEach((botao) => {
      botao.setAttribute('aria-pressed', String(acessorios.includes(botao.dataset.acessorio!)));
    });
    this.raiz.querySelectorAll<HTMLElement>('[data-estrategia]').forEach((botao) => {
      botao.setAttribute('aria-pressed', String(botao.dataset.estrategia === s.estrategiaId));
    });
  }

  falar(mensagem: string): void {
    this.el('#fala').textContent = mensagem;
  }

  renderizarHistorico(nomes: string[]): void {
    this.el<HTMLButtonElement>('[data-acao="desfazer"]').disabled = nomes.length === 0;
    this.el('#historico').textContent = nomes.length
      ? nomes.slice(-5).reverse().join(' • ')
      : 'nenhuma ação ainda';
  }

  renderizarControles(mudo: boolean, relogioAtivo: boolean): void {
    this.el('[data-acao="som"]').textContent = mudo ? '🔇 Som desligado' : '🔊 Som ligado';
    this.el('[data-acao="relogio"]').textContent = relogioAtivo ? '⏸ Pausar tempo' : '▶ Retomar tempo';
  }

  private medidor(nome: string, valor: number, unidade: string): void {
    this.el(`#${nome}-barra`).style.width = `${valor}%`;
    this.el(`#${nome}-valor`).textContent = `${Math.round(valor)}${unidade}`;
  }
}
