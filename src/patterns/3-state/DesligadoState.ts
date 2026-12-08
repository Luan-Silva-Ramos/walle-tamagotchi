import type { ActionResult } from '../../core/types';
import { RobotState, type RobotContext } from './RobotState';

/** Sucata: só aceita reparo ou uma carga suave. */
export class DesligadoState extends RobotState {
  readonly id = 'desligado';
  readonly nome = 'Desligado / Sucata';
  readonly aparencia = { inclinacaoOlhos: 24, palpebras: 1, corOlhos: '#5b5f63' };

  compactarLixo(robo: RobotContext): ActionResult {
    return this.recusar(robo, '... (sem resposta)');
  }

  recarregar(robo: RobotContext): ActionResult {
    if (robo.getEstrategia().geraCalor) {
      return this.recusar(robo, 'Desligado não aguenta Turbo. Tente o sol.');
    }
    return super.recarregar(robo);
  }
}
