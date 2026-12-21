# SCM Projects OrçaPrint3D

**Versão atual: 3.3** (aparece à frente do nome da app, no cabeçalho). Ao publicar uma versão nova, o número da CACHE em `sw.js` acompanha-a (`scm-orca-3.3`, `scm-orca-3.4`, ...).

Orçamentação de impressão 3D pelo custo real de produção — SCM Projects.

Os dados (materiais, stock, parâmetros, emitente, histórico) ficam guardados no
navegador do dispositivo, não neste ficheiro. Não sincronizam entre dispositivos:
usar Exportar / Importar em Parâmetros para os transferir.

## Ficheiros

| Ficheiro | Para que serve |
|---|---|
| `index.html` | a aplicação inteira |
| `manifest.webmanifest` | permite instalar como aplicação |
| `sw.js` | funcionamento sem internet |
| `icone-192.png`, `icone-512.png`, `scm-orca.ico` | ícones |

## Publicar

GitHub Pages: Settings -> Pages -> Source: `main`, pasta `/ (root)`.

## Atualizar

Substituir `index.html` e incrementar o número em `CACHE`, dentro de `sw.js`
(de `scm-orca-v1` para `scm-orca-v2`). Sem isso, os dispositivos que já
instalaram continuam a ver a versão antiga.


## Estado para clientes (estado.html)

A página `estado.html` mostra a cada cliente, com o seu código, o estado do orçamento ou da encomenda e o custo total por peça (sem lucro, material nem custos internos).

1. Na app, aba **Estado**, indica o endereço do site e carrega em **Gerar estado.json**.
2. No GitHub, no repositório do site: *Add file → Upload files*, arrasta o `estado.json` (substitui o anterior) e faz *Commit*.
3. Copia a mensagem de cada cliente (link + código) e envia-lha.

O `estado.json` vai cifrado: sem o código de cada cliente não se lê nada. Repete os passos 1 e 2 sempre que o estado mudar.

## Histórico público (historico.html)

A página `historico.html` mostra a toda a gente o histórico da SCM Projects: referência, peça, quantidade e estado animado. Sem preços, sem nomes de clientes e sem botões.

1. Na app, aba **Estado**, cartão **Histórico público**: escolhe o que aparece e carrega em **Gerar historico.json**.
2. No GitHub, no repositório do site: *Add file → Upload files*, arrasta o `historico.json` (substitui o anterior) e faz *Commit*.

Este ficheiro não é cifrado: é público por desenho.

## Preços de envio (portes.json)

Na aba **Portes**, o botão **Atualizar preços online** lê o ficheiro `portes.json` publicado com o site e mostra o que muda antes de aplicar. Para atualizar os preços, substitui o `portes.json` no repositório (*Add file → Upload files*). Também se pode carregar o ficheiro à mão com **Carregar ficheiro…**.

## Histórico de versões

Todas as versões anteriores à 2.0 foram versões de construção da app, a partir da 0.0. Cada número de versão usa-se **uma só vez**: nunca se repete nem se reutiliza, mesmo que a alteração seja pequena.

- **3.3** — Balanço anual: «Pagamentos por ano» só aceita 1 a 14; um valor impossível já não multiplica o salário e gera um aviso.
- **3.2** — Área «Encargos»: seguro de acidentes de trabalho (custo interno por hora produtiva, só depois de confirmares o impacto), reserva da Segurança Social separada para vendas e serviços, contribuições pagas, painel mensal e anual e margem após encargos no orçamento.
- **3.1** — Ficha de segurança com conclusão gerada automaticamente a partir do que foi preenchido (o estado continua a ser decidido pelo titular). Número de lote nas encomendas produzidas, no formato SCM-P001-LAAAA-NN. Cartão de identificação para a embalagem, com o logotipo da ENI, ativo só com a ficha de segurança APROVADA.
- **3.0** — Referência por tipo de produto (SCM-P0001, SCM-PROT0001, SCM-S0001) e separador «Referências»; falhas contadas em peças e diluídas no orçamento seguinte; novo passo Embalado antes do Pago; botão «Faturar no FIZ»; desfazer pagamento, produção e encomenda; gráfico de receitas, falhas e lucro; nota do CAE 22260; contador de placas produzidas com nota para o cliente no estado e no histórico público; página inicial com botões e botão «Atualizações»; Materiais e stock com «Novo material» (formulário) e «Ver stock» por tipo de material (PLA, PETG, Nylon…), com editar e remover; o histórico público e o estado da encomenda mostram também o estado Embalado. Endereços do GitHub já preenchidos na app; página inicial em duas colunas. Botão «Acerca da App» no cabeçalho; nota de rodapé no estado e no histórico público. Botão WhatsApp na lista de encomendas em curso (aba Estado). Página «Balanço anual» com receitas, custos, lucro operacional, estimativa de IRS e Segurança Social, lucro líquido, comparação entre anos e relatório em PDF e CSV. Início de atividade em 01/01/2027, com isenção da Segurança Social nos primeiros 12 meses e previsão por ano. Histórico separado em orçamentos e encomendas, por ano (2026 = ano anterior à atividade, vendas pontuais; 2027 = início de atividade); o ano seguinte só aparece em dezembro, para consulta. Botões Guardar e Novo por baixo do Início; um orçamento novo começa com os dados da peça por preencher. Escolha entre «Orçar peça» e «Orçar modelação»: no modo modelação só ficam ativos descrição, foto, horas de modelação, escalão, margem, cliente, IVA, validade, prazo e desconto promocional; sem material, máquina, embalagem nem envio, e sem passo «Embalado». Catálogo de referências com ficha de cada artigo: produtos SCM-P001 a P015 (catálogo CAE 22260), serviços SCM-S001 a S007 e protótipos SCM-PROT; referências com 3 dígitos, permanentes e nunca reutilizadas (só se descontinuam); escolha do artigo do catálogo no orçamento, que acompanha a encomenda, a produção e os documentos. Ficha de segurança simplificada por produto e protótipo (coluna «Segurança» nas Referências): materiais e processo de impressão, utilização, riscos e medidas, verificações por tipo (ensaio formal, verificação prática, simples observação) com condições, resultado e limitações, requisitos do art. 22.º do Reg. 2024/3110 só para produtos de construção, enquadramento legal de referência com data de revisão e conclusão, com estado PENDENTE, APROVADO ou NÃO APROVADO decidido sempre por ti, ficha em PDF com histórico de avaliações, e a aprovação cai se mudar o material ou algo relevante.
- **2.9** — Histórico público com a foto da peça (miniatura) e opção de a esconder por orçamento. **Atualiza também o historico.html.**
- **2.8** — Publicar no GitHub: botão que envia o estado.json e o historico.json diretamente para o repositório do site.
- **2.7** — Sincronização entre dispositivos (Parâmetros): cópia cifrada (AES‑GCM) num repositório privado do GitHub, com deteção de conflitos.
- **2.6** — Importar cópia de segurança com aviso em janela, deteção de ficheiros errados e confirmação antes de substituir; avisos visíveis no telemóvel.
- **2.5** — Aba Portes: atualizar preços de envio (portes.json).
- **2.4** — Histórico público (historico.html): estado animado, sem preços nem botões.
- **2.3** — Ficha de encomenda em PDF (com detalhes, sem lucro).
- **2.2** — Aba Estado e página online para clientes; histórico de versões.
- **2.1** — Novo nome: SCM Projects OrçaPrint3D.
- **2.0** — A app passa a mostrar a versão.
- **0.0, 0.1, 0.2 … 1.8, 1.9** — Todas as versões da 0.0 à 1.9 são versões de construção da aplicação OrçaPrint3D, feitas antes de a versão aparecer na app. A numeração visível começa na 2.0. Na app, o botão «📜 Atualizações» (página inicial) mostra todas as versões, com a última em destaque.
