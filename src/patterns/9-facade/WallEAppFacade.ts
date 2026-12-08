/**
 * PADRÃO: FACADE
 *
 * Porta de entrada única do sistema. A interface chama apenas os métodos públicos
 * desta classe e não conhece robô, comandos, estratégias ou observadores.
 *
 * É também o "composition root": o único lugar onde os serviços concretos
 * são criados e injetados (DEPENDENCY INJECTION).
 */
import type { AccessoryId, StrategyId } from '../../core/types';
import { WallERobot } from '../1-singleton/WallERobot';
import type { RobotDependencies } from '../2-dependency-injection/contracts';
import { DomRenderer } from '../2-dependency-injection/DomRenderer';
import { PatternTraceLogger } from '../2-dependency-injection/PatternTraceLogger';
import { WebAudioService } from '../2-dependency-injection/WebAudioService';
import { CargaSolarStrategy } from '../4-strategy/CargaSolarStrategy';
import { CargaTurboBateriaStrategy } from '../4-strategy/CargaTurboBateriaStrategy';
import { ModoEconomiaStrategy } from '../4-strategy/ModoEconomiaStrategy';
import type { RechargeStrategy } from '../4-strategy/RechargeStrategy';
import { SoundFactory } from '../6-factory/SoundFactory';
import { LogObserver } from '../7-observer/LogObserver';
import { SoundObserver } from '../7-observer/SoundObserver';
import { UIObserver } from '../7-observer/UIObserver';
import type { Command } from '../8-command/Command';
import { CommandHistory } from '../8-command/CommandHistory';
import { CompactarLixoCommand } from '../8-command/CompactarLixoCommand';
import { EquiparAcessorioCommand } from '../8-command/EquiparAcessorioCommand';
import { RecarregarCommand } from '../8-command/RecarregarCommand';
import { ReiniciarCommand } from '../8-command/ReiniciarCommand';
import { RepararCommand } from '../8-command/RepararCommand';
import { TrocarEstrategiaCommand } from '../8-command/TrocarEstrategiaCommand';

const INTERVALO_DO_RELOGIO_MS = 4000;

export class WallEAppFacade {
  private readonly deps: RobotDependencies;
  private readonly robo: WallERobot;
  private readonly historico = new CommandHistory();
  private readonly estrategias: Record<StrategyId, RechargeStrategy> = {
    solar: new CargaSolarStrategy(),
    turbo: new CargaTurboBateriaStrategy(),
    economia: new ModoEconomiaStrategy(),
  };
  private relogio?: number;
  private mudo = false;

  constructor(raiz: Document) {
    // 1) cria os serviços concretos
    const logger = new PatternTraceLogger(
      raiz.querySelector<HTMLElement>('#raio-x')!,
      raiz.querySelector<HTMLElement>('#legenda')!,
    );
    this.deps = {
      logger,
      renderer: new DomRenderer(raiz),
      audio: new WebAudioService(new SoundFactory(), logger),
    };

    // 2) injeta no robô (SINGLETON)
    logger.iniciarFluxo('Inicialização');
    logger.registrar('FACADE', 'montando o sistema');
    logger.registrar('DI', 'injetando áudio, renderizador e logger no construtor');
    this.robo = WallERobot.getInstance(this.deps);
    const mesmaUnidade = WallERobot.getInstance() === this.robo;
    logger.registrar('SINGLETON', `2ª chamada de getInstance() devolve a mesma unidade? ${mesmaUnidade}`);

    // 3) inscreve os observadores (OBSERVER)
    this.robo.attach(new UIObserver(this.deps.renderer, logger));
    this.robo.attach(new SoundObserver(this.deps.audio, logger));
    this.robo.attach(new LogObserver(logger));
    logger.registrar('OBSERVER', 'UI, Sound e Log inscritos no robô');
  }

  // =============== API pública usada pela interface ===============

  iniciar(): void {
    this.deps.renderer.renderizar(this.robo.getSnapshot());
    this.deps.renderer.renderizarHistorico([]);
    this.deps.renderer.falar('Wall-E online. Vamos limpar a Terra?');
    this.ligarRelogio();
  }

  compactarLixo(): void {
    this.executar(new CompactarLixoCommand(this.robo));
  }

  recarregar(): void {
    this.executar(new RecarregarCommand(this.robo));
  }

  reparar(): void {
    this.executar(new RepararCommand(this.robo));
  }

  equiparAcessorio(id: AccessoryId): void {
    this.executar(new EquiparAcessorioCommand(this.robo, id));
  }

  selecionarEstrategia(id: StrategyId): void {
    if (id === this.robo.getEstrategiaId()) return;
    this.executar(new TrocarEstrategiaCommand(this.robo, this.estrategias[id]));
  }

  reiniciar(): void {
    this.executar(new ReiniciarCommand(this.robo));
  }

  desfazer(): void {
    this.deps.audio.desbloquear();
    this.deps.logger.iniciarFluxo('Desfazer');
    this.deps.logger.registrar('FACADE', 'desfazer()');
    const comando = this.historico.desfazer();
    if (!comando) return;
    this.deps.logger.registrar('COMMAND', `undo() de "${comando.nome}"`);
    this.deps.renderer.falar(`Desfeito: ${comando.nome}.`);
    this.deps.renderer.renderizarHistorico(this.historico.nomes());
  }

  alternarSom(): void {
    this.deps.audio.desbloquear();
    this.mudo = this.deps.audio.alternarMudo();
    this.atualizarControles();
  }

  alternarRelogio(): void {
    if (this.relogio === undefined) this.ligarRelogio();
    else this.desligarRelogio();
  }

  limparRaioX(): void {
    this.deps.logger.limpar();
  }

  // =============== detalhes internos ===============

  private executar(comando: Command): void {
    this.deps.audio.desbloquear();
    this.deps.logger.iniciarFluxo(comando.nome);
    this.deps.logger.registrar('FACADE', 'recebeu o clique');
    this.deps.logger.registrar('COMMAND', `execute() de "${comando.nome}"`);
    const resultado = this.historico.executar(comando);
    this.deps.renderer.falar(resultado.mensagem);
    this.deps.renderer.renderizarHistorico(this.historico.nomes());
  }

  private ligarRelogio(): void {
    this.relogio = window.setInterval(() => {
      this.deps.logger.iniciarFluxo('⏱ Passagem do tempo');
      this.robo.passarTempo();
    }, INTERVALO_DO_RELOGIO_MS);
    this.atualizarControles();
  }

  private desligarRelogio(): void {
    window.clearInterval(this.relogio);
    this.relogio = undefined;
    this.atualizarControles();
  }

  private atualizarControles(): void {
    this.deps.renderer.renderizarControles(this.mudo, this.relogio !== undefined);
  }
}
