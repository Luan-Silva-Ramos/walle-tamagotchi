/** Observador concreto: registra a transição no Raio-X. */
import type { ILogger } from '../2-dependency-injection/contracts';
import type { Observer, RobotEvent } from './Observer';

export class LogObserver implements Observer {
  constructor(private readonly logger: ILogger) {}

  update(evento: RobotEvent): void {
    if (evento.tipo !== 'estado-alterado') return;
    this.logger.registrar('OBSERVER', `LogObserver: ${evento.anterior} → ${evento.snapshot.estadoId}`);
  }
}
