<div align="center">

# DevLinks

**Meu cartão de visitas online: portfólio, redes e contato em uma única página, com modo claro e escuro.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Sem frameworks](https://img.shields.io/badge/sem-frameworks-2DD4BF)
![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)

### [Acessar o projeto](https://caiofreitas-lab.github.io/DevLinks/)

<img src="docs/demo.gif" alt="Demonstração da troca entre o modo claro e o modo escuro" width="300">

</div>

## Sobre o projeto

O DevLinks é um agregador de links: reúne em um só endereço os lugares onde me encontrar.
Ao trocar de tema, mudam as cores, o fundo e também a foto do perfil.

O projeto nasceu no **Discover**, da Rocketseat, e depois foi redesenhado, com nova identidade visual,
fundo animado e links atualizados. Usa apenas HTML, CSS e JavaScript, sem frameworks ou etapa de build.

## Telas

### No celular

| Modo claro | Modo escuro |
| :---: | :---: |
| <img src="docs/claro.jpg" alt="Página no modo claro, com a foto de óculos escuros" width="300"> | <img src="docs/escuro.jpg" alt="Página no modo escuro, com a foto de óculos de grau" width="300"> |

### No computador

![Página no modo escuro em uma tela de computador](docs/computador.jpg)

## Funcionalidades

- **Modo claro e escuro:** alternado por um botão com animação.
- **Foto por tema:** óculos escuros no claro, óculos de grau no escuro.
- **Preferência salva:** o navegador lembra o tema escolhido.
- **Fundo animado:** luzes coloridas em movimento sobre um padrão de pontos, feito só com CSS.
- **Links principais:** portfólio, GitHub, LinkedIn e e-mail, além dos ícones de redes sociais.
- **Layout responsivo:** adaptado a celular e computador.

## Tecnologias

| Tecnologia | Uso no projeto |
| --- | --- |
| HTML5 | Estrutura semântica e ícones em SVG |
| CSS3 | Variáveis, Flexbox, gradientes, `backdrop-filter` e animações |
| JavaScript | Troca de tema e `localStorage` |
| Google Fonts | Fonte Inter |

## Destaques técnicos

| Objetivo | Solução |
| --- | --- |
| Trocar todas as cores de uma vez | Variáveis CSS redefinidas pela classe `light` |
| Trocar a foto sem piscar | As duas imagens ficam empilhadas e alternam por `opacity` |
| Fundo animado sem imagens nem bibliotecas | `radial-gradient` em pseudo-elementos com `@keyframes` |
| Manter o tema entre visitas | `localStorage`, com proteção caso esteja indisponível |
| Respeitar quem prefere menos movimento | `prefers-reduced-motion` desativa as animações |
| Acessibilidade | Botão real, rótulos `aria-label` e texto alternativo nas fotos |

## Como executar

Não há dependências para instalar.

```bash
git clone https://github.com/caiofreitas-lab/DevLinks.git
cd DevLinks
```

Abra o arquivo `index.html` no navegador.

## Estrutura

```
├── index.html          conteúdo e links
├── style.css           temas, fundo e responsividade
├── JavaScript/app.js   troca de tema
├── Imagens/            fotos e ícones do botão
└── docs/               imagens deste README
```

## Créditos

- Projeto de origem: Discover, da [Rocketseat](https://www.rocketseat.com.br) ([layout original no Figma](https://www.figma.com/design/y7XLSVbT9IbngjwUShR3rN/DevLinks-%E2%80%A2-Projeto-Discover--Community---Copy-?node-id=10-620)).
- Ícones das redes sociais: [Bootstrap Icons](https://icons.getbootstrap.com) (MIT).
- Redesenho desenvolvido com apoio de IA (Claude).

## Autor

**Caio Felipe Freitas Silva**

[Portfólio](https://caiox.netlify.app) · [LinkedIn](https://www.linkedin.com/in/caiofreitas-lab) · [GitHub](https://github.com/caiofreitas-lab)

Distribuído sob a licença [MIT](LICENSE).
