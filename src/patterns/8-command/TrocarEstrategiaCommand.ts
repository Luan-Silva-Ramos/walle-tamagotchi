import type { ActionResult } from '../../core/types';
import type { WallERobot } from '../1-singleton/WallERobot';
import type { RechargeStrategy } from '../4-strategy/RechargeStrategy';
import { RobotCommand } from './Command';

export class TrocarEstrategiaCommand extends RobotCommand {
  readonly nome: string;

  constructor(robo: WallERobot, private readonly estrategia: RechargeStrategy) {
    super(robo);
    this.nome = `Usar ${estrategia.nome}`;
  }

  protected agir(): ActionResult {
    this.robo.setEstrategia(this.estrategia);
    return { sucesso: true, mensagem: `Estratégia: ${this.estrategia.nome}.` };
  }
}
