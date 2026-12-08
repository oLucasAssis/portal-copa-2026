# ⚽ Portal Copa do Mundo 2026

Portal web interativo desenvolvido como projeto acadêmico do curso de **Análise e Desenvolvimento de Sistemas (ADS)**.

O projeto foi desenvolvido durante a realização da Copa do Mundo FIFA 2026, com a proposta de reunir informações sobre a competição em um único ambiente. Enquanto os jogos aconteciam, o portal consultava uma fonte externa de dados para atualizar informações e placares das partidas, permitindo acompanhar o andamento do torneio.

Além das funcionalidades relacionadas à Copa, o projeto conta com um módulo de geração e análise de senhas, desenvolvido para aplicar conceitos de lógica de programação e combinatória.

## ✨ Funcionalidades

### ⚽ Portal da Copa

- **Login e cadastro:** telas demonstrativas para criação de usuário e acesso ao portal.
- **Grupos:** visualização das 48 seleções distribuídas em 12 grupos.
- **Calendário:** consulta das partidas, datas, horários e placares, com horários apresentados em Brasília (BRT).
- **Classificação:** acompanhamento da pontuação e do desempenho das seleções.
- **Mata-mata:** visualização do chaveamento das fases eliminatórias até a final.
- **Estádios:** informações sobre os 16 estádios da competição.
- **Convocações:** consulta aos jogadores relacionados às seleções.
- **Atualização de partidas:** integração com dados da ESPN para consultar informações e placares, com atualização automática em intervalos de 60 segundos.
- **Fallback local:** utilização de dados armazenados localmente quando a consulta externa não está disponível.
- **Encerramento da competição:** exibição da seleção campeã ao final da experiência do portal.

### 🔐 Gerador e analisador de senhas

- Geração automática de senhas com 4 letras e 2 números.
- Análise manual de senhas.
- Avaliação da força das senhas conforme as regras implementadas.
- Histórico de senhas geradas, com data e horário.
- Seleção e exclusão de registros do histórico.
- Simulação de recuperação de acesso ao portal.

O gerador considera um total de **45.697.600 combinações possíveis**.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação no projeto |
|---|---|
| HTML5 | Estrutura e organização do conteúdo |
| CSS3 | Estilização, layout e responsividade |
| JavaScript | Lógica de programação, interações e atualização dinâmica |
| localStorage | Armazenamento local de usuários, placares e histórico |
| ESPN | Fonte externa para consulta de informações das partidas |
| FlagCDN | Carregamento das bandeiras das seleções |
| Google Fonts | Tipografia da interface |

## 📁 Estrutura do projeto

```text
portal-copa-2026/
│
├── assets/
│   ├── script.js
│   └── style.css
│
├── index.html
├── README.md
└── .gitignore
```

## 🚀 Como executar

O projeto não necessita de instalação de dependências, uso de npm ou processo de compilação.

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o arquivo `index.html` utilizando a extensão **Live Server**.
4. O portal será aberto no navegador.

Também é possível executar um servidor local utilizando Python:

```bash
python -m http.server 8000
```

Depois, acesse:

```text
http://localhost:8000
```

## ℹ️ Observações

- Este projeto possui finalidade acadêmica e educacional.
- A aplicação funciona no front-end e não possui backend próprio.
- O login e o cadastro são demonstrativos e não representam um sistema de autenticação seguro.
- As informações armazenadas com `localStorage` permanecem no navegador utilizado e não são sincronizadas entre dispositivos.
- O histórico de senhas também utiliza armazenamento local, não sendo um banco de dados remoto.
- A atualização de partidas depende da disponibilidade e do funcionamento da fonte externa consultada.
- Algumas imagens, bandeiras e fontes são carregadas de serviços externos, dependendo de conexão com a internet.
- O projeto não possui vínculo oficial com a FIFA.

## 👨‍💻 Autor

**Lucas Nascimento**

Estudante de Análise e Desenvolvimento de Sistemas.

---

Projeto acadêmico desenvolvido para colocar em prática conhecimentos de desenvolvimento web, lógica de programação, consumo de dados externos, manipulação de informações e construção de interfaces interativas.
