import type { AccessoryId, ActionResult } from '../../core/types';
import type { WallERobot } from '../1-singleton/WallERobot';
import { RobotCommand } from './Command';

/** Comando com parâmetro: qual acessório equipar ou remover. */
export class EquiparAcessorioCommand extends RobotCommand {
  readonly nome: string;

  constructor(robo: WallERobot, private readonly acessorio: AccessoryId) {
    super(robo);
    this.nome = `Acessório: ${acessorio}`;
  }

  protected agir(): ActionResult {
    return this.robo.alternarAcessorio(this.acessorio);
  }
}
