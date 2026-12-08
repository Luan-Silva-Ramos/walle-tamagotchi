/**
 * PADRÃO: DECORATOR
 *
 * RobotComponent é a interface comum ao robô "puro" (WallERobot) e aos acessórios.
 * Cada Decorator EMBRULHA outro componente e acrescenta algo ao resultado dele.
 * A lógica do WallERobot não muda quando um acessório novo é criado.
 */
import type { AccessoryId, RobotStats } from '../../core/types';

export interface RobotComponent {
  getStats(): RobotStats;
  getAcessorios(): AccessoryId[];
}

export abstract class RobotDecorator implements RobotComponent {
  abstract readonly id: AccessoryId;

  constructor(protected readonly embrulhado: RobotComponent) {}

  getStats(): RobotStats {
    return this.embrulhado.getStats();
  }

  getAcessorios(): AccessoryId[] {
    return [...this.embrulhado.getAcessorios(), this.id];
  }
}
