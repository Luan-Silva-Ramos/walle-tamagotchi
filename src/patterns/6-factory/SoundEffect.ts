/** Produto da fábrica: todo efeito sonoro sabe se tocar em um AudioContext. */
export interface SoundEffect {
  tocar(contexto: AudioContext, inicio: number): void;
}

/** Sintetiza uma nota (sem nenhum arquivo MP3). */
export function nota(
  contexto: AudioContext,
  inicio: number,
  duracao: number,
  de: number,
  para = de,
  onda: OscillatorType = 'sine',
  volume = 0.15,
): void {
  const oscilador = contexto.createOscillator();
  const ganho = contexto.createGain();
  oscilador.type = onda;
  oscilador.frequency.setValueAtTime(de, inicio);
  oscilador.frequency.exponentialRampToValueAtTime(para, inicio + duracao);
  ganho.gain.setValueAtTime(volume, inicio);
  ganho.gain.exponentialRampToValueAtTime(0.001, inicio + duracao);
  oscilador.connect(ganho).connect(contexto.destination);
  oscilador.start(inicio);
  oscilador.stop(inicio + duracao);
}
