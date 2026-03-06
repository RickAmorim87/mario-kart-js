# 🏆 Mario Kart.JS

> Simulador de corridas Mario Kart em Node.js — Desafio de Projeto DIO

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=node.js)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)
![DIO](https://img.shields.io/badge/DIO-Formação%20Node.js-purple?style=flat-square)

---

## 📖 Sobre o Projeto

Este projeto é uma implementação do desafio **Mario Kart.JS** da formação Node.js da [DIO (Digital Innovation One)](https://www.dio.me/). A ideia é simular corridas do famoso jogo da Nintendo usando lógica de programação em Node.js puro — sem dependências externas.

---

## 🎮 Personagens

| Personagem   | ⚡ Velocidade | 🔄 Manobrabilidade | 💪 Poder |
|--------------|:-----------:|:-----------------:|:-------:|
| 🔴 Mario      | 4           | 3                 | 3       |
| 🌸 Peach      | 3           | 4                 | 2       |
| 🟢 Yoshi      | 2           | 4                 | 3       |
| 🐢 Bowser     | 5           | 2                 | 5       |
| 💚 Luigi      | 3           | 4                 | 4       |
| 🦍 Donkey Kong| 2           | 2                 | 5       |

---

## 🕹️ Regras da Corrida

A corrida tem **5 rodadas**. A cada rodada, um bloco de pista é sorteado aleatoriamente:

| Bloco       | Atributo Usado      | Efeito                                                     |
|-------------|---------------------|------------------------------------------------------------|
| 🏁 Reta      | Velocidade          | Quem somar mais (dado + velocidade) ganha **+1 ponto**     |
| 🔄 Curva     | Manobrabilidade     | Quem somar mais (dado + manobrabilidade) ganha **+1 ponto**|
| 💥 Confronto | Poder               | Quem perder (dado + poder menor) perde **-1 ponto** (mín: 0)|

**Vence quem tiver mais pontos ao final das 5 rodadas.**

---

## 🏗️ Estrutura do Projeto

```
mario-kart-js/
├── src/
│   ├── index.js        # Ponto de entrada — define os jogadores
│   ├── characters.js   # Dados dos personagens
│   ├── gameEngine.js   # Motor do jogo (lógica de corrida)
│   └── utils.js        # Utilitários: dado, pista, cores, etc.
├── package.json
└── README.md
```

---

## 🚀 Como Executar

### Pré-requisitos
- [Node.js](https://nodejs.org/) v18 ou superior

### Instalação

```bash
# Clone o repositório
git clone https://github.com/SEU_USUARIO/mario-kart-js.git
cd mario-kart-js

# Execute o jogo
npm start
```

### Personalizando a Corrida

Edite o arquivo `src/index.js` e escolha dois personagens:

```js
// Opções: mario | peach | yoshi | bowser | luigi | donkeyKong
const player1 = CHARACTERS.mario;
const player2 = CHARACTERS.bowser;
```

---

## ✨ Melhorias Implementadas (além do original)

- ✅ Código modularizado em múltiplos arquivos (`characters`, `gameEngine`, `utils`)
- ✅ Cores e emojis no terminal para uma experiência mais imersiva
- ✅ Placar exibido após cada rodada
- ✅ Proteção contra pontuação negativa (mínimo 0)
- ✅ Efeito de suspense com `sleep()` entre as rodadas
- ✅ Suporte a `--watch` no Node.js para reload automático

---

## 📚 Conceitos Utilizados

- **Módulos CommonJS** (`require` / `module.exports`)
- **Funções assíncronas** (`async/await`, `setTimeout`)
- **Programação funcional** com funções puras e separação de responsabilidades
- **Operador ternário** e **Math.max** para lógica de pontuação
- **Template literals** para formatação de saída
- **Códigos ANSI** para colorir o terminal

---

## 🔗 Referências

- [Repositório original do desafio](https://github.com/digitalinnovationone/formacao-nodejs/tree/main/03-projeto-mario-kart)
- [Node.js Docs](https://nodejs.org/docs/latest/api/)
- [DIO — Digital Innovation One](https://www.dio.me/)

---

## 📝 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
