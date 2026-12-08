/**
 * PADRÃO: STATE
 *
 * O mesmo botão faz coisas diferentes conforme o estado do robô. Em vez de
 * `if (bateria < 25)` espalhados, cada estado é uma classe e o robô DELEGA a ação.
 *
 * Esta classe base traz o comportamento padrão; cada estado sobrescreve o que muda.
 */
import type { ActionResult, Appearance, RobotStats, SoundType, StateId, Vitals } from '../../core/types';
import type { RechargeStrategy } from '../4-strategy/RechargeStrategy';

/** O que um estado enxerga do robô (evita acoplar os estados à classe WallERobot). */
export interface RobotContext {
  getStatsEquipado(): RobotStats;
  getEstrategia(): RechargeStrategy;
  alterarSinais(variacao: Partial<Vitals>): void;
  adicionarCubos(quantidade: number): void;
  emitirSom(tipo: SoundType): void;
  registrarEstrategia(detalhe: string): void;
}

export abstract class RobotState {
  abstract readonly id: StateId;
  abstract readonly nome: string;
  abstract readonly aparencia: Appearance;

  compactarLixo(robo: RobotContext): ActionResult {
    return this.compactar(robo, 15, 12, 'Cubo de lixo pronto! Bip-bip!');
  }

  recarregar(robo: RobotContext): ActionResult {
    const estrategia = robo.getEstrategia();
    robo.registrarEstrategia(`${estrategia.nome}: calcular()`);
    robo.emitirSom('bipe-feliz');
    robo.alterarSinais(estrategia.calcular(robo.getStatsEquipado()));
    return { sucesso: true, mensagem: `${estrategia.nome}: energia entrando...` };
  }

  reparar(robo: RobotContext): ActionResult {
    robo.emitirSom('metalico');
    robo.alterarSinais({ integridade: 35, temperatura: -30 });
    return { sucesso: true, mensagem: 'Peças trocadas e circuitos resfriados.' };
  }

  protected compactar(robo: RobotContext, energia: number, calor: number, mensagem: string): ActionResult {
    const stats = robo.getStatsEquipado();
    robo.emitirSom('metalico');
    robo.adicionarCubos(stats.cubosPorCompactacao);
    robo.alterarSinais({
      bateria: -Math.round(energia * robo.getEstrategia().fatorConsumo),
      temperatura: calor,
      integridade: -Math.round(6 * stats.fatorDesgaste),
    });
    return { sucesso: true, mensagem };
  }

  protected recusar(robo: RobotContext, mensagem: string): ActionResult {
    robo.emitirSom('negado');
    return { sucesso: false, mensagem };
  }
}
