/**
 * PADRÃO: OBSERVER
 *
 * O Subject (o robô) só conhece a interface Observer. Ele avisa que algo mudou
 * e não faz ideia de que existem som, tela ou log do outro lado.
 */
import type { RobotSnapshot, StateId } from '../../core/types';

export type RobotEvent =
  | { tipo: 'sinais-alterados'; snapshot: RobotSnapshot }
  | { tipo: 'estado-alterado'; anterior: StateId; snapshot: RobotSnapshot };

export interface Observer {
  update(evento: RobotEvent): void;
}

export class Subject {
  private readonly observadores = new Set<Observer>();

  attach(observador: Observer): void {
    this.observadores.add(observador);
  }

  detach(observador: Observer): void {
    this.observadores.delete(observador);
  }

  protected notify(evento: RobotEvent): void {
    this.observadores.forEach((o) => o.update(evento));
  }
}
