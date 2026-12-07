# Área de Trabalho

Painel central com todos os meus apps do GitHub, organizados por área:
Segurança do Trabalho, Gestão e Negócios, Educação e Treinamento, Pessoal e Família.

Acesse: https://eguilherme88-wq.github.io/area-de-trabalho/

## Recursos
- Remover apps da área de trabalho (botão **−** ou modo **Editar**) e restaurar em **Removidos**
- No celular e no tablet, os apps abrem dentro da própria Área de Trabalho, em tela cheia, sem abrir o navegador (botão ← volta ao painel)
- Instalar como app no Windows e no Linux (Chrome, Edge, Brave ou Chromium) pelo botão **Instalar no PC**
- Sem conflito com outros apps: dados salvos com prefixo exclusivo e service worker restrito a `/area-de-trabalho/`
- Atualização automática: novos repositórios públicos com GitHub Pages aparecem sozinhos na área **Novos**
- Configurações (engrenagem): logomarca do Administrador e logomarca de Masters e Usuários, nome, 8 temas, modo claro/escuro, ícones médio/pequeno/lista, criar e editar áreas
- Avisos ao abrir apps (Configurações → **Avisos ao abrir apps**, só o Administrador vê e publica): separados do painel lateral; escolha **Quando mostrar** (ao abrir pela Área de Trabalho, no app antes do login ou no app depois do login), o período (de/até), em quais apps (todos ou só os marcados) e a frequência (toda vez ou só na 1ª vez por pessoa). Botões **OK** e **Cancelar**
- Os apps mostram os avisos "no app" com o `aviso.js` deste repositório (carregador; o código fica em `aviso-core.js`): `<script src="https://eguilherme88-wq.github.io/area-de-trabalho/aviso.js" defer></script>`. Ele lê `config/avisos` no banco (leitura pública, ver `firestore.rules`)
