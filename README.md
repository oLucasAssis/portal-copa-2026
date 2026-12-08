# Portal Copa do Mundo 2026

Portal web interativo sobre a Copa do Mundo FIFA 2026, desenvolvido com HTML, CSS e JavaScript.

## Funcionalidades

- Visualização dos grupos e seleções.
- Calendário de partidas.
- Classificação dos grupos.
- Chave do mata-mata.
- Área de estádios.
- Consulta/atualização de informações de partidas por serviços externos, com dados locais de apoio quando aplicável.
- Tela de acesso e cadastro demonstrativa, com dados armazenados no navegador.
- Gerador e analisador de senhas com histórico local.

## Tecnologias

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- `localStorage`
- Integração com fontes externas de dados e Google Fonts

## Como executar

Não há dependências npm nem etapa de build.

1. Extraia ou clone o repositório.
2. Abra a pasta no Visual Studio Code.
3. Abra `index.html` no navegador.

Para desenvolvimento, recomenda-se usar a extensão **Live Server** do VS Code e abrir o `index.html` por ela.

Também é possível iniciar um servidor local com Python:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Estrutura

```text
portal-copa-2026/
├── index.html
├── assets/
│   ├── style.css
│   └── script.js
├── README.md
├── REVISAO.md
└── .gitignore
```

## Observações

- O projeto é front-end e não possui backend ou banco de dados remoto próprio.
- Cadastros, sessões e histórico que usam `localStorage` ficam no navegador e não são sincronizados entre dispositivos.
- A autenticação demonstrativa não deve ser usada para proteger contas ou informações reais.
- Consultas a serviços externos dependem da disponibilidade, das políticas de acesso e do formato desses serviços.
- Confira datas, horários, resultados e demais informações esportivas antes de usar o portal como fonte oficial.

## Autor

**Lucas Nascimento** — [GitHub @oLucasAssis](https://github.com/oLucasAssis)

Projeto desenvolvido para fins de estudo e prática de desenvolvimento web.
