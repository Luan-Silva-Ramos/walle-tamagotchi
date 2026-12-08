/** Observador concreto: reage a mudanças de State com um som. */
import type { SoundType, StateId } from '../../core/types';
import type { IAudioService, ILogger } from '../2-dependency-injection/contracts';
import type { Observer, RobotEvent } from './Observer';

const SOM_POR_ESTADO: Record<StateId, SoundType> = {
  'operacional': 'bipe-feliz',
  'bateria-fraca': 'alerta-bateria',
  'superaquecido': 'alarme',
  'desligado': 'desligamento',
};

export class SoundObserver implements Observer {
  constructor(
    private readonly audio: IAudioService,
    private readonly logger: ILogger,
  ) {}

  update(evento: RobotEvent): void {
    if (evento.tipo !== 'estado-alterado') return;
    this.logger.registrar('OBSERVER', `SoundObserver: som de "${evento.snapshot.estadoNome}"`);
    this.audio.tocar(SOM_POR_ESTADO[evento.snapshot.estadoId], 0.45);
  }
}
