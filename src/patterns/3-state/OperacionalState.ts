import { RobotState } from './RobotState';

/** Feliz: tudo funciona com o comportamento padrão. */
export class OperacionalState extends RobotState {
  readonly id = 'operacional';
  readonly nome = 'Operacional / Feliz';
  readonly aparencia = { inclinacaoOlhos: -4, palpebras: 0, corOlhos: '#7ee08a' };
}
