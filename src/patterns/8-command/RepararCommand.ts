import type { ActionResult } from '../../core/types';
import { RobotCommand } from './Command';

export class RepararCommand extends RobotCommand {
  readonly nome = 'Reparar';

  protected agir(): ActionResult {
    return this.robo.reparar();
  }
}
