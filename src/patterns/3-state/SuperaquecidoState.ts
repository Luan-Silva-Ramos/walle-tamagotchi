import type { ActionResult } from '../../core/types';
import { RobotState, type RobotContext } from './RobotState';

/** Superaquecido ou danificado: não trabalha e rejeita cargas que esquentam. */
export class SuperaquecidoState extends RobotState {
  readonly id = 'superaquecido';
  readonly nome = 'Superaquecido / Danificado';
  readonly aparencia = { inclinacaoOlhos: -18, palpebras: 0.2, corOlhos: '#ff5a3c' };

  compactarLixo(robo: RobotContext): ActionResult {
    return this.recusar(robo, 'Alerta! Preciso de reparo antes de compactar.');
  }

  recarregar(robo: RobotContext): ActionResult {
    if (robo.getEstrategia().geraCalor) {
      return this.recusar(robo, 'Carga Turbo bloqueada: eu derreteria!');
    }
    return super.recarregar(robo);
  }
}
