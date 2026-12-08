import type { ActionResult } from '../../core/types';
import { RobotCommand } from './Command';

export class RecarregarCommand extends RobotCommand {
  readonly nome = 'Recarregar';

  protected agir(): ActionResult {
    return this.robo.recarregar();
  }
}
