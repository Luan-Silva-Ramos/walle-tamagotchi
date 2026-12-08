/**
 * Implementação concreta de IAudioService com a Web Audio API.
 * DI em cadeia: este serviço também recebe a fábrica e o logger pelo construtor.
 */
import type { SoundType } from '../../core/types';
import type { SoundFactory } from '../6-factory/SoundFactory';
import type { IAudioService, ILogger } from './contracts';

export class WebAudioService implements IAudioService {
  private contexto?: AudioContext;
  private mudo = false;

  constructor(
    private readonly fabrica: SoundFactory,
    private readonly logger: ILogger,
  ) {}

  /** Navegadores só liberam áudio depois de um gesto do usuário. */
  desbloquear(): void {
    this.contexto ??= new AudioContext();
    if (this.contexto.state === 'suspended') void this.contexto.resume();
  }

  alternarMudo(): boolean {
    this.mudo = !this.mudo;
    return this.mudo;
  }

  tocar(tipo: SoundType, atrasoSegundos = 0): void {
    const efeito = this.fabrica.criar(tipo); // FACTORY
    this.logger.registrar('FACTORY', `SoundFactory.criar('${tipo}')${this.mudo ? ' (mudo)' : ''}`);
    if (this.mudo || !this.contexto) return;
    efeito.tocar(this.contexto, this.contexto.currentTime + atrasoSegundos);
  }
}
