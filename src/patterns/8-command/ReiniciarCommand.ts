import type { ActionResult } from '../../core/types';
import { RobotCommand } from './Command';

export class ReiniciarCommand extends RobotCommand {
  readonly nome = 'Reiniciar';

  protected agir(): ActionResult {
    this.robo.reiniciar();
    return { sucesso: true, mensagem: 'Sistemas reiniciados.' };
  }
}
