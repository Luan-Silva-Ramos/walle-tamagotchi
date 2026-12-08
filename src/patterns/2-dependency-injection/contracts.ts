/**
 * PADRÃO: DEPENDENCY INJECTION
 *
 * O robô e os observers dependem destas INTERFACES, nunca das classes concretas.
 * Quem escolhe as implementações é a Facade, que as entrega pelo construtor.
 * Para testar sem navegador, basta injetar versões falsas destes três contratos.
 */
import type { PatternName, RobotSnapshot, SoundType } from '../../core/types';

export interface IAudioService {
  desbloquear(): void;
  tocar(tipo: SoundType, atrasoSegundos?: number): void;
  alternarMudo(): boolean;
}

export interface IRenderer {
  renderizar(snapshot: RobotSnapshot): void;
  falar(mensagem: string): void;
  renderizarHistorico(nomes: string[]): void;
  renderizarControles(mudo: boolean, relogioAtivo: boolean): void;
}

export interface ILogger {
  /** Abre um novo grupo no Raio-X (um clique = um fluxo). */
  iniciarFluxo(titulo: string): void;
  registrar(padrao: PatternName, detalhe: string): void;
  limpar(): void;
}

export interface RobotDependencies {
  audio: IAudioService;
  renderer: IRenderer;
  logger: ILogger;
}
