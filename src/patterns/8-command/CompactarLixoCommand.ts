import type { ActionResult } from '../../core/types';
import { RobotCommand } from './Command';

export class CompactarLixoCommand extends RobotCommand {
  readonly nome = 'Compactar lixo';

  protected agir(): ActionResult {
    return this.robo.compactarLixo();
  }
}
