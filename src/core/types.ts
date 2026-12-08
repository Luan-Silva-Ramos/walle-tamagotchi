/** Tipos compartilhados. Só descrevem dados: nenhum comportamento mora aqui. */

export type StateId = 'operacional' | 'bateria-fraca' | 'superaquecido' | 'desligado';
export type StrategyId = 'solar' | 'turbo' | 'economia';
export type AccessoryId = 'esteiras' | 'placa-solar' | 'barata';
export type SoundType = 'bipe-feliz' | 'alerta-bateria' | 'metalico' | 'desligamento' | 'alarme' | 'negado';
export type PatternName =
  | 'SINGLETON' | 'DI' | 'STATE' | 'STRATEGY' | 'DECORATOR'
  | 'FACTORY' | 'OBSERVER' | 'COMMAND' | 'FACADE';

export interface Vitals {
  bateria: number;
  temperatura: number;
  integridade: number;
}

/** Atributos que os Decorators podem melhorar. */
export interface RobotStats {
  cubosPorCompactacao: number;
  fatorDesgaste: number;
  bonusSolar: number;
  reparoPorCiclo: number;
}

/** Como o robô aparece em cada State. */
export interface Appearance {
  inclinacaoOlhos: number; // graus; positivo = olhos "caídos"
  palpebras: number;       // 0 = aberto, 1 = fechado
  corOlhos: string;
}

export interface RobotSnapshot extends Vitals {
  cubos: number;
  estadoId: StateId;
  estadoNome: string;
  aparencia: Appearance;
  estrategiaId: StrategyId;
  acessorios: AccessoryId[];
}

export interface ActionResult {
  sucesso: boolean;
  mensagem: string;
}
