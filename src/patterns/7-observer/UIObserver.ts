/** Observador concreto: redesenha a tela a cada mudança. */
import type { ILogger, IRenderer } from '../2-dependency-injection/contracts';
import type { Observer, RobotEvent } from './Observer';

export class UIObserver implements Observer {
  constructor(
    private readonly renderer: IRenderer,
    private readonly logger: ILogger,
  ) {}

  update(evento: RobotEvent): void {
    this.renderer.renderizar(evento.snapshot);
    if (evento.tipo === 'estado-alterado') {
      this.logger.registrar('OBSERVER', 'UIObserver: atualizou olhos e painel');
    }
  }
}
