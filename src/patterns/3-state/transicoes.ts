/** Regras de transição centralizadas: dados os sinais vitais, qual é o estado? */
import type { StateId, Vitals } from '../../core/types';
import { BateriaFracaState } from './BateriaFracaState';
import { DesligadoState } from './DesligadoState';
import { OperacionalState } from './OperacionalState';
import type { RobotState } from './RobotState';
import { SuperaquecidoState } from './SuperaquecidoState';

export const LIMITES = { bateriaFraca: 25, superaquecimento: 80, danoGrave: 30 };

// Os estados não guardam dados, então uma instância de cada basta.
const ESTADOS: Record<StateId, RobotState> = {
  'operacional': new OperacionalState(),
  'bateria-fraca': new BateriaFracaState(),
  'superaquecido': new SuperaquecidoState(),
  'desligado': new DesligadoState(),
};

export function resolverEstado({ bateria, temperatura, integridade }: Vitals): RobotState {
  if (bateria <= 0 || integridade <= 0) return ESTADOS['desligado'];
  if (temperatura >= LIMITES.superaquecimento || integridade <= LIMITES.danoGrave) return ESTADOS['superaquecido'];
  if (bateria <= LIMITES.bateriaFraca) return ESTADOS['bateria-fraca'];
  return ESTADOS['operacional'];
}
