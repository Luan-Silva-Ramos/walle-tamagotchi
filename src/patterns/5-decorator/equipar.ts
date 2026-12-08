import type { AccessoryId } from '../../core/types';
import type { RobotComponent, RobotDecorator } from './RobotComponent';
import { BarataDeEstimacaoDecorator, EsteirasOffRoadDecorator, PlacaSolarExtraDecorator } from './decorators';

const CATALOGO: Record<AccessoryId, new (c: RobotComponent) => RobotDecorator> = {
  'esteiras': EsteirasOffRoadDecorator,
  'placa-solar': PlacaSolarExtraDecorator,
  'barata': BarataDeEstimacaoDecorator,
};

/**
 * Monta a "cebola" de Decorators a partir do robô base.
 * Reconstruir do zero permite remover qualquer camada, inclusive uma do meio.
 */
export function equipar(base: RobotComponent, ids: AccessoryId[]): RobotComponent {
  return ids.reduce<RobotComponent>((componente, id) => new CATALOGO[id](componente), base);
}
