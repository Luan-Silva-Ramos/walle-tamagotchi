/**
 * PADRÃO: SINGLETON
 *
 * Existe uma única unidade Wall-E:
 *   - o construtor é `private`, então `new WallERobot()` não compila fora daqui;
 *   - `getInstance()` cria na primeira chamada e depois devolve sempre a mesma.
 *
 * A mesma classe participa de outros padrões:
 *   - DI:        recebe áudio, renderizador e logger pelo construtor;
 *   - STATE:     é o "contexto" que delega ações ao estado atual;
 *   - STRATEGY:  guarda a estratégia de recarga selecionada;
 *   - DECORATOR: é o componente base que os acessórios embrulham;
 *   - OBSERVER:  é o Subject que notifica os observadores.
 */
import type {
  AccessoryId, ActionResult, RobotSnapshot, RobotStats, SoundType, StrategyId, Vitals,
} from '../../core/types';
import type { RobotDependencies } from '../2-dependency-injection/contracts';
import type { RobotContext, RobotState } from '../3-state/RobotState';
import { resolverEstado } from '../3-state/transicoes';
import { CargaSolarStrategy } from '../4-strategy/CargaSolarStrategy';
import type { RechargeStrategy } from '../4-strategy/RechargeStrategy';
import { equipar } from '../5-decorator/equipar';
import type { RobotComponent } from '../5-decorator/RobotComponent';
import { Subject } from '../7-observer/Observer';

/** Fotografia dos dados mutáveis, usada pelo "Desfazer" dos Commands. */
export interface RobotMemento {
  sinais: Vitals;
  cubos: number;
  acessorios: AccessoryId[];
  estrategia: RechargeStrategy;
}

const SINAIS_INICIAIS: Vitals = { bateria: 60, temperatura: 30, integridade: 100 };
const limitar = (v: number) => Math.min(100, Math.max(0, v));

export class WallERobot extends Subject implements RobotComponent, RobotContext {
  private static instancia?: WallERobot;

  private sinais: Vitals = { ...SINAIS_INICIAIS };
  private cubos = 0;
  private estado: RobotState = resolverEstado(SINAIS_INICIAIS);
  private estrategia: RechargeStrategy = new CargaSolarStrategy();
  private equipamento: RobotComponent = this; // sem acessórios = o próprio robô

  // DEPENDENCY INJECTION: o robô não cria nenhum serviço, apenas os recebe.
  private constructor(private readonly deps: RobotDependencies) {
    super();
  }

  static getInstance(deps?: RobotDependencies): WallERobot {
    if (!WallERobot.instancia) {
      if (!deps) throw new Error('A primeira chamada de getInstance() precisa das dependências.');
      WallERobot.instancia = new WallERobot(deps);
    }
    return WallERobot.instancia;
  }

  // ---------- Componente base do DECORATOR ----------
  getStats(): RobotStats {
    return { cubosPorCompactacao: 1, fatorDesgaste: 1, bonusSolar: 0, reparoPorCiclo: 0 };
  }

  getAcessorios(): AccessoryId[] {
    return [];
  }

  getStatsEquipado(): RobotStats {
    return this.equipamento.getStats();
  }

  alternarAcessorio(id: AccessoryId): ActionResult {
    const atuais = this.equipamento.getAcessorios();
    const removendo = atuais.includes(id);
    const novos = removendo ? atuais.filter((a) => a !== id) : [...atuais, id];
    this.equipamento = equipar(this, novos);
    this.deps.logger.registrar('DECORATOR', `camadas: ${['WallERobot', ...novos].join(' + ')}`);
    this.deps.audio.tocar('metalico');
    this.atualizar();
    return { sucesso: true, mensagem: removendo ? 'Acessório removido.' : 'Olha o visual novo!' };
  }

  // ---------- STATE: o robô apenas delega ao estado atual ----------
  compactarLixo(): ActionResult {
    return this.delegar('compactarLixo');
  }

  recarregar(): ActionResult {
    return this.delegar('recarregar');
  }

  reparar(): ActionResult {
    return this.delegar('reparar');
  }

  private delegar(acao: 'compactarLixo' | 'recarregar' | 'reparar'): ActionResult {
    this.deps.logger.registrar('STATE', `"${this.estado.nome}" decide ${acao}()`);
    return this.estado[acao](this);
  }

  // ---------- STRATEGY ----------
  setEstrategia(estrategia: RechargeStrategy): void {
    this.estrategia = estrategia;
    this.deps.logger.registrar('STRATEGY', `agora usando ${estrategia.nome}`);
    this.atualizar();
  }

  getEstrategia(): RechargeStrategy {
    return this.estrategia;
  }

  getEstrategiaId(): StrategyId {
    return this.estrategia.id;
  }

  // ---------- Operações usadas pelos estados ----------
  alterarSinais(variacao: Partial<Vitals>): void {
    this.sinais = {
      bateria: limitar(this.sinais.bateria + (variacao.bateria ?? 0)),
      temperatura: limitar(this.sinais.temperatura + (variacao.temperatura ?? 0)),
      integridade: limitar(this.sinais.integridade + (variacao.integridade ?? 0)),
    };
    this.atualizar();
  }

  adicionarCubos(quantidade: number): void {
    this.cubos += quantidade;
  }

  emitirSom(tipo: SoundType): void {
    this.deps.audio.tocar(tipo); // dependência injetada
  }

  registrarEstrategia(detalhe: string): void {
    this.deps.logger.registrar('STRATEGY', detalhe);
  }

  /** Passagem do tempo: gasta bateria, esfria e deixa a barata trabalhar. */
  passarTempo(): void {
    const ligado = this.estado.id !== 'desligado';
    this.alterarSinais({
      bateria: ligado ? -1 : 0,
      temperatura: this.sinais.temperatura > 30 ? -2 : 0,
      integridade: ligado ? this.getStatsEquipado().reparoPorCiclo : 0,
    });
  }

  // ---------- Suporte ao Desfazer ----------
  criarMemento(): RobotMemento {
    return {
      sinais: { ...this.sinais },
      cubos: this.cubos,
      acessorios: this.equipamento.getAcessorios(),
      estrategia: this.estrategia,
    };
  }

  restaurar(memento: RobotMemento): void {
    this.sinais = { ...memento.sinais };
    this.cubos = memento.cubos;
    this.equipamento = equipar(this, memento.acessorios);
    this.estrategia = memento.estrategia;
    this.atualizar();
  }

  reiniciar(): void {
    this.restaurar({ sinais: SINAIS_INICIAIS, cubos: 0, acessorios: [], estrategia: new CargaSolarStrategy() });
  }

  getSnapshot(): RobotSnapshot {
    return {
      ...this.sinais,
      cubos: this.cubos,
      estadoId: this.estado.id,
      estadoNome: this.estado.nome,
      aparencia: this.estado.aparencia,
      estrategiaId: this.estrategia.id,
      acessorios: this.equipamento.getAcessorios(),
    };
  }

  /** Recalcula o estado e avisa os observadores (OBSERVER). */
  private atualizar(): void {
    const anterior = this.estado;
    this.estado = resolverEstado(this.sinais);
    if (anterior === this.estado) {
      this.notify({ tipo: 'sinais-alterados', snapshot: this.getSnapshot() });
      return;
    }
    this.deps.logger.registrar('STATE', `transição para "${this.estado.nome}"`);
    this.notify({ tipo: 'estado-alterado', anterior: anterior.id, snapshot: this.getSnapshot() });
  }
}
