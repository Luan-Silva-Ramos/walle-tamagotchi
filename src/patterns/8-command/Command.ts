/**
 * PADRÃO: COMMAND
 *
 * Cada ação vira um objeto com execute() e undo(). Assim a ação pode ser guardada
 * em um histórico e desfeita, e quem a dispara não precisa saber como ela funciona.
 */
import type { ActionResult } from '../../core/types';
import type { RobotMemento, WallERobot } from '../1-singleton/WallERobot';

export interface Command {
  readonly nome: string;
  execute(): ActionResult;
  undo(): void;
}

/** Base comum: fotografa o robô antes de agir para poder desfazer. */
export abstract class RobotCommand implements Command {
  abstract readonly nome: string;
  private antes?: RobotMemento;

  constructor(protected readonly robo: WallERobot) {}

  execute(): ActionResult {
    this.antes = this.robo.criarMemento();
    return this.agir();
  }

  undo(): void {
    if (this.antes) this.robo.restaurar(this.antes);
  }

  protected abstract agir(): ActionResult;
}
