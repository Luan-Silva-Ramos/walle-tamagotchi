/**
 * PADRÃO: STRATEGY
 *
 * Três algoritmos de recarga com a mesma interface. O robô guarda "uma estratégia"
 * e a usa sem if/switch; o usuário troca o objeto em tempo de execução.
 */
import type { RobotStats, StrategyId, Vitals } from '../../core/types';

export interface RechargeStrategy {
  readonly id: StrategyId;
  readonly nome: string;
  /** Estratégias que esquentam são recusadas por alguns States. */
  readonly geraCalor: boolean;
  /** Multiplica o gasto de bateria ao trabalhar com esta estratégia selecionada. */
  readonly fatorConsumo: number;
  /** Devolve a VARIAÇÃO dos sinais vitais. */
  calcular(stats: RobotStats): Partial<Vitals>;
}
