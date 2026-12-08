/** Implementação concreta de ILogger: alimenta o painel "Raio-X dos Padrões". */
import type { PatternName } from '../../core/types';
import type { ILogger } from './contracts';

const MAXIMO_DE_FLUXOS = 30;

export class PatternTraceLogger implements ILogger {
  private titulo = 'Sistema';
  private passos?: HTMLOListElement; // criado só quando o fluxo registra algo

  constructor(
    private readonly lista: HTMLElement,
    private readonly legenda: HTMLElement,
  ) {}

  iniciarFluxo(titulo: string): void {
    this.titulo = titulo;
    this.passos = undefined;
  }

  registrar(padrao: PatternName, detalhe: string): void {
    const passo = document.createElement('li');
    passo.dataset.padrao = padrao;
    const etiqueta = document.createElement('b');
    etiqueta.textContent = padrao;
    passo.append(etiqueta, ` ${detalhe}`);
    this.passosAtuais().append(passo);
    this.piscar(padrao);
    console.debug(`[${padrao}] ${detalhe}`);
  }

  limpar(): void {
    this.lista.replaceChildren();
    this.passos = undefined;
  }

  private passosAtuais(): HTMLOListElement {
    if (this.passos) return this.passos;
    const fluxo = document.createElement('section');
    const cabecalho = document.createElement('h3');
    cabecalho.textContent = this.titulo;
    this.passos = document.createElement('ol');
    fluxo.append(cabecalho, this.passos);
    this.lista.prepend(fluxo); // mais recente no topo
    while (this.lista.children.length > MAXIMO_DE_FLUXOS) this.lista.lastElementChild?.remove();
    return this.passos;
  }

  private piscar(padrao: PatternName): void {
    const selo = this.legenda.querySelector<HTMLElement>(`[data-padrao="${padrao}"]`);
    if (!selo) return;
    selo.classList.remove('ativo');
    void selo.offsetWidth; // reinicia a animação CSS
    selo.classList.add('ativo');
  }
}
