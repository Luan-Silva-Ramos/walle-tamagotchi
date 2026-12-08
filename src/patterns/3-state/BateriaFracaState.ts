import type { ActionResult } from '../../core/types';
import { RobotState, type RobotContext } from './RobotState';

/** Cansado: ainda trabalha, mas em ritmo reduzido. */
export class BateriaFracaState extends RobotState {
  readonly id = 'bateria-fraca';
  readonly nome = 'Bateria Fraca / Cansado';
  readonly aparencia = { inclinacaoOlhos: 17, palpebras: 0.45, corOlhos: '#f2b632' };

  compactarLixo(robo: RobotContext): ActionResult {
    return this.compactar(robo, 8, 6, 'Compactando... bem... devagar...');
  }
}
