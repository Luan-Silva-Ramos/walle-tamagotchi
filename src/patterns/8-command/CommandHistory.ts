/** Invoker: executa comandos e guarda os bem-sucedidos para desfazer (pilha). */
import type { ActionResult } from '../../core/types';
import type { Command } from './Command';

const LIMITE = 20;

export class CommandHistory {
  private readonly pilha: Command[] = [];

  executar(comando: Command): ActionResult {
    const resultado = comando.execute();
    if (resultado.sucesso) {
      this.pilha.push(comando);
      if (this.pilha.length > LIMITE) this.pilha.shift();
    }
    return resultado;
  }

  desfazer(): Command | undefined {
    const comando = this.pilha.pop();
    comando?.undo();
    return comando;
  }

  nomes(): string[] {
    return this.pilha.map((c) => c.nome);
  }
}
