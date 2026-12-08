/** Decorators concretos. Todos partem de super.getStats() e apenas acrescentam. */
import type { RobotStats } from '../../core/types';
import { RobotDecorator } from './RobotComponent';

export class EsteirasOffRoadDecorator extends RobotDecorator {
  readonly id = 'esteiras';

  getStats(): RobotStats {
    const base = super.getStats();
    return {
      ...base,
      cubosPorCompactacao: base.cubosPorCompactacao + 1, // alcança mais lixo
      fatorDesgaste: base.fatorDesgaste * 0.5,
    };
  }
}

export class PlacaSolarExtraDecorator extends RobotDecorator {
  readonly id = 'placa-solar';

  getStats(): RobotStats {
    const base = super.getStats();
    return { ...base, bonusSolar: base.bonusSolar + 12 };
  }
}

/** Hal, a barata de estimação, faz pequenos reparos enquanto o tempo passa. */
export class BarataDeEstimacaoDecorator extends RobotDecorator {
  readonly id = 'barata';

  getStats(): RobotStats {
    const base = super.getStats();
    return { ...base, reparoPorCiclo: base.reparoPorCiclo + 1 };
  }
}
