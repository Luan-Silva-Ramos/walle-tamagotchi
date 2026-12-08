# 🤖 Wall-E Tamagotchi: 9 Padrões de Projeto

SPA em **TypeScript puro + Vite** (sem framework e sem arquivos de áudio ou imagem) que demonstra nove padrões de projeto. O painel **Raio-X dos Padrões** mostra, a cada clique, o caminho percorrido no código.

> Projeto acadêmico de fãs, sem vínculo com a Disney/Pixar.

## Estrutura

```
walle-tamagotchi/
├── index.html                      # tela e robô em SVG
├── src/
│   ├── main.ts                     # ponto de entrada
│   ├── style.css                   # tema e aparência por estado
│   ├── core/types.ts               # tipos compartilhados
│   ├── ui/controles.ts             # botões → somente a Facade
│   └── patterns/
│       ├── 1-singleton/            # WallERobot
│       ├── 2-dependency-injection/ # contratos + áudio, renderer e logger
│       ├── 3-state/                # 4 estados + regras de transição
│       ├── 4-strategy/             # Solar, Turbo, Economia
│       ├── 5-decorator/            # Off-road, Placa solar, Hal
│       ├── 6-factory/              # SoundFactory (Web Audio API)
│       ├── 7-observer/             # Sound, UI e Log observers
│       ├── 8-command/              # comandos + histórico (desfazer)
│       └── 9-facade/               # WallEAppFacade
└── .github/workflows/deploy.yml    # publicação no GitHub Pages
```

## Fluxo de um clique

```
Botão → Facade → Command → WallERobot → State (usa Strategy / Decorator)
                                  └→ Observers → UI · Som (Factory) · Log
```

## Onde está cada padrão

| Padrão | Arquivo principal | Ideia em uma frase |
|---|---|---|
| Singleton | `1-singleton/WallERobot.ts` | Construtor privado e `getInstance()` |
| Dependency Injection | `2-dependency-injection/contracts.ts` | O robô recebe interfaces pelo construtor |
| State | `3-state/RobotState.ts` | O mesmo botão se comporta de formas diferentes |
| Strategy | `4-strategy/RechargeStrategy.ts` | Algoritmos de recarga intercambiáveis |
| Decorator | `5-decorator/RobotComponent.ts` | Acessórios embrulham o robô e somam atributos |
| Factory | `6-factory/SoundFactory.ts` | Só a fábrica conhece as classes de som |
| Observer | `7-observer/Observer.ts` | O robô avisa sem saber quem escuta |
| Command | `8-command/Command.ts` | Ações como objetos, com `execute()` e `undo()` |
| Facade | `9-facade/WallEAppFacade.ts` | Porta única para a interface |

## Regras do jogo

| Estado | Quando | O que muda |
|---|---|---|
| Operacional | situação normal | tudo funciona |
| Bateria Fraca | bateria ≤ 25 | compacta em ritmo reduzido |
| Superaquecido / Danificado | temperatura ≥ 80 ou integridade ≤ 30 | não compacta; recusa Turbo |
| Desligado | bateria ou integridade em 0 | só aceita reparo ou carga suave |

O tempo passa a cada 4 segundos (gasta bateria e resfria). Use **Pausar tempo** durante a gravação.

## Rodar localmente

Requer Node.js 20.19 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # checa os tipos e gera a pasta dist/
```

## Publicar

### 1. Subir para o GitHub

Crie um repositório vazio no site do GitHub e, nesta pasta:

```bash
git init -b main
git add .
git commit -m "Wall-E Tamagotchi com 9 padroes de projeto"
git remote add origin https://github.com/SEU_USUARIO/walle-tamagotchi.git
git push -u origin main
```

### 2a. GitHub Pages

No repositório: **Settings → Pages → Source: GitHub Actions**. Depois, em **Actions**, rode "Deploy no GitHub Pages" (ou faça um novo push). O endereço será `https://SEU_USUARIO.github.io/walle-tamagotchi/`.

### 2b. Vercel

Em [vercel.com](https://vercel.com): **Add New → Project**, importe o repositório e clique em **Deploy**. O Vite é detectado automaticamente.

## Roteiro do vídeo (cerca de 8 minutos)

| Tempo | Na tela | No código |
|---|---|---|
| 0:00 | Apresente o robô e o Raio-X | árvore de pastas |
| 0:45 | Recarregue a página: fluxo "Inicialização" | Facade (construtor), DI, Singleton |
| 2:15 | Pause o tempo e clique em Reiniciar; compacte 1 vez | `controles.ts` → Facade → Command |
| 3:15 | Compacte até cansar (3º clique) e até desligar (5º) | State, Observer, Factory |
| 5:00 | Solar para religar; Reiniciar; Turbo 2 vezes até superaquecer e 1 vez mais para ser recusado | Strategy e State juntos |
| 6:15 | Reparar e depois Desfazer | `CommandHistory` |
| 7:00 | Equipe os 3 acessórios e remova o do meio | Decorator e `equipar.ts` |
| 7:45 | Conclusão: como adicionar um som ou acessório novo | catálogos |

## Perguntas que podem surgir

- **Singleton não atrapalha a injeção de dependências?** Há tensão: as dependências só valem na primeira chamada de `getInstance()`. Aqui só a Facade cria o robô. Em um sistema maior, um contêiner de DI controlaria a instância única.
- **Onde ficam as transições de estado?** Centralizadas em `3-state/transicoes.ts`. O GoF permite isso ou que cada estado decida o próximo.
- **Como funciona o Desfazer?** Cada comando guarda uma foto do robô antes de agir (a ideia do padrão Memento) e a restaura. O tempo decorrido depois da ação também é revertido.
- **Como criar um acessório?** Adicione o id em `AccessoryId`, crie a classe em `decorators.ts`, registre em `equipar.ts` e inclua o botão e o desenho (`data-peca`) no `index.html`. A lógica do robô não muda.
