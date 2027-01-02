# SCM Projects OrçaPrint3D

**Versão atual: 7.7** (aparece à frente do nome da app, no cabeçalho). O nome da CACHE em `sw.js` leva a versão e uma marca do `index.html` (`scm-orca-7.7-ec4ee737`); a própria app atualiza-o quando usas «Publicar a app» na área Estado.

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

Usa «Publicar a app» na área Estado da própria app: escolhe o `scm-orca-site.zip` e ela envia só o que mudou, com um nome de `CACHE` novo em `sw.js`. À mão: substitui `index.html` e `sw.js` e muda o nome em `CACHE`; sem isso, os dispositivos que já instalaram continuam a ver a versão antiga.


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

- **7.7** — ofertas produzidas só com o botão «Arquivar»; botão «Data» para alterar as datas do orçamento e da encomenda.
- **7.6** — «Arquivo» passa a ser um botão do Histórico (ao lado de «Encomendas»), em vez de uma aba. Retirado «Faturar no FIZ»; novo botão «Faturado».
- **7.5** — Estado: dois cartões retirados (passam para «Publicar no GitHub»); botão «Arquivar» nas encomendas pagas e aba «Arquivar» (só de consulta).
- **7.4** — retirado o botão «Rascunho FIZ» (e a ligação à API do FIZ).
- **7.3** — Faturação: «Rascunho FIZ» cria a fatura-recibo como rascunho no FIZ (API); a emissão, o ATCUD, a comunicação à AT e o SAF-T ficam no FIZ.
- **7.2** — ofertas também saem do histórico público e do cartão «Orçamentos e encomendas em curso».
- **7.1** — encomendas pagas saem do histórico público e do cartão «Orçamentos e encomendas em curso».
- **7.0** — cartão «Plano de encomendas» com o texto visível e centrado, a toda a largura.
- **6.9** — impressoras 3D: cartão «Impressoras 3D» nos Parâmetros (a Creality K2 Combo é a MAQ.-01; as outras ficam MAQ.-02, MAQ.-03… só quando as registas), valor/hora, potências, vida útil, manutenção e horas/ano por máquina, seletor «Impressora» no orçamento (aparece só com mais de uma), retrato no histórico e amortização por impressora na Faturação.
- **6.8** — botão «Diagnóstico» no histórico: cálculo completo de cada orçamento (sem dados de clientes), para perceber lucro baixo ou prejuízo.
- **6.7** — diálogo de produção com falhas já não mostra «lucro real» nem «cobrar a mais»: as falhas só entram na diluição do preço dos orçamentos novos.
- **6.6** — retirado o seletor «Diluir falhas de uma encomenda anterior» do cartão «Oferta, repetição e descontos» (as falhas diluem-se automaticamente). Os seguros só entram nos orçamentos novos a partir de 1/1/2027; a Segurança Social (pelos cálculos da lei) só entra nos custos gerais diluídos quando há valor a pagar.
- **6.5** — condições de pagamento do orçamento: pronto pagamento; despesas (custos que a app não regista, subcontratações e seguros) podem transitar para os anos seguintes até ficarem recuperadas nas encomendas pagas; cartão «Despesas diluídas e liquidadas» com a indicação «✔ Liquidada». As falhas de produção registadas numa encomenda passam automaticamente para «Custos que a app não regista» (a transitar), diluem-se com os restantes custos gerais e deixam de descontar ao lucro da encomenda.
- **6.4** — documento do orçamento sem detalhe mostra o preço por unidade logo a seguir à linha do desconto/promoção.
- **6.3** — validade da proposta em seletor de 30 ou 60 dias, com a indicação nas condições de que depois desse prazo o orçamento e a encomenda posterior são rejeitados; custos que a app não conhece nos Encargos separados por mês.
- **6.2** — quantidade total do cliente dividida em encomendas (ex.: 1000 porta-chaves em 10 encomendas de 100), com plano no orçamento e botão «Próxima encomenda» no histórico.
- **6.1** — Cartões de garantia (a partir de scmprojects.pt/garantia.html): sujeito à garantia legal de consumo (cliente particular) e fora dela (cliente empresarial). Botão «Garantia» nas encomendas do Histórico; formatos A6 e A5.
- **6.0** — Alerta de validade: orçamentos cuja validade terminou sem passarem a encomendado aparecem no Início com o botão «Rejeitar» (ou «Rejeitar todos») e ficam marcados no Histórico. Histórico público: só produtos encomendados (a página também ignora orçamentos de ficheiros antigos). Numeração: 10 versões por número (x.0 a x.9).
- **5.9** — Encargos só contam a partir do início de atividade (1/1/2027): seguros e Segurança Social não contam antes; isenção inicial da SS de 1/1/2027 a 1/1/2028.
- **5.8** — Histórico dos orçamentos: cada orçamento mostra também o preço por unidade (sem envio e sem IVA).
- **5.7** — Histórico do produto: coluna «Melhor» para escolher o melhor orçamento de cada produto; fica gravado no histórico dos orçamentos (selo ★). Corrigido o alargamento horizontal do separador Orçamento no telemóvel.
- **5.6** — Encargos: novo cartão «Seguro de acidentes pessoais» (apólice, histórico, inclusão opcional nos orçamentos e no Balanço).
- **5.5** — As falhas de produção do ano diluem-se automaticamente nas horas de máquina dos orçamentos novos (com teto), em vez de subirem o preço de um só orçamento; novo indicador em Encargos.
- **5.4** — Botão «Atualizar parâmetros fiscais» (Balanço anual): IAS, escalões de IRS e Segurança Social por ano, com pré-visualização. Lê o `fiscal.json` deste site; para ter valores novos sem mudar de versão basta editar esse ficheiro (estado «definitivo» ou «previsto») e publicá-lo. Taxas de IRS de 2026 corrigidas (Decreto-Lei n.º 212/2026).
- **5.3** — «Custos que a app não regista» e «Subcontratações» passam para Encargos; dois indicadores novos: o que se dilui no preço e a recuperação dos custos gerais.
- **5.2** — Ao atualizar a página fica-se na mesma página (e posição do ecrã) em vez de voltar ao menu inicial.
- **5.1** — Corrigido: erro de arranque com a ligação ao GitHub guardada; os parâmetros e dados do emitente nunca são substituídos em silêncio ao atualizar; ficheiro importado é juntado ao GitHub (nada se apaga); cópia automática antes de a sincronização alterar dados.
- **5.0** — A pertença à Ordem dos Engenheiros e o número só constam do relatório geral (Dossier técnico) e dos documentos técnicos. Botões «Atualizar» (dados e app, ao lado de «Atualizações»); repositório e token do GitHub guardados e ocultos no dispositivo (um só token para publicar e sincronizar); «Esquecer» pede confirmação. Cópias de segurança no GitHub (enviar, importar e envio automático diário, cifradas, no repositório privado). Token, repositório e palavra-passe ficam sempre guardados (com cópia interna de recuperação); os dados também têm cópia interna automática («Recuperar cópia interna»).
- **4.9** — Sempre atualizada: sincronização automática entre dispositivos (histórico, estados das encomendas, materiais, clientes, balanço…) e atualização automática do site; novo espaço de Subcontratações (Balanço e Processos de fabrico), diluídas no preço como os custos gerais.
- **4.8** — Cartão de identificação: descrição do lote da peça (editável, guardada no lote).
- **4.7** — Cartão de identificação: escolher imprimir por lote (um cartão para o lote) ou por unidade (um cartão por peça).
- **4.6** — Cartão do material: Notas técnicas até 5000 caracteres, com caixa que cresce e contador.
- **4.5** — Lista de clientes: o campo Cliente do orçamento é um seletor editável ligado a uma lista (gerida no botão «Clientes»), já com os clientes do histórico.
- **4.4** — A fotografia do orçamento aparece em todo o lado onde há espaço para foto (cabeçalho dos documentos do produto, Referências, Histórico, Resumo, Estado, diálogos, Processos, Fiscalização).
- **4.3** — Cartão de identificação sem depender da aprovação da ficha de segurança: o cartão só com identificação (produto, lote ou n.º de série, fabricante, quantidade) já se cria e imprime em PDF mesmo com a ficha por aprovar; o cartão completo, com avisos de segurança, continua a pedir a ficha aprovada. Se faltar a morada ou o email em Parâmetros, a app avisa e deixa escolher entre ir preencher ou criar mesmo assim. O botão passou a «Criar PDF dos cartões» e abre logo a impressão." Nova página «Processos de fabrico»: por produto, monta a estrutura entradas → processo → produto (por exemplo filamento e argolas de metal → montagem manual → porta-chaves embalado), vê o consumo previsto e registado de cada encomenda, regista os componentes no stock e imprime os consumos em PDF.
- **4.2** — A app identifica o que falta e leva-te diretamente ao campo: na ficha de segurança cada ponto de «Falta para poder aprovar» é um atalho que abre a secção, mostra o campo e realça-o; o mesmo nos materiais (fabricante, lote, FDS), nos avisos dos cartões e do folheto (morada e email em Parâmetros), nos documentos em falta da Fiscalização e na publicação (repositório e token).
- **4.1** — Ficha de segurança por lote ou n.º de série: cada verificação e cada nota do histórico podem ficar ligadas a um lote ou n.º de série da mesma referência (por exemplo, a versão preta e a versão branca), ou a todos. A ficha mostra o resumo por lote, o dossiê indica o lote em cada verificação, e o cartão de segurança pode ser gerado para um lote, com as verificações gerais e as desse lote.
- **4.0** — Novo módulo Fiscalização e Conformidade: painel com os indicadores principais; lista de verificação por produto (conforme, por verificar, não aplicável, necessita de correção) com observações e sem declarar conformidade sozinha; registo de reclamações e incidentes e de ações corretivas e preventivas, ligados à ficha de segurança e ao lote; preparação de documentação para fiscalização com dossier técnico em PDF (índice, versão documental, paginação, logótipo), documentos à escolha e sem dados pessoais de clientes por defeito. Controlo documental: as versões da ficha de segurança ficam guardadas e consulta-se a versão válida na data de fabrico; alterações a materiais ou parâmetros de fabrico sinalizam a revisão dos produtos afetados sem mudar conclusões; os lotes eliminados ficam num registo permanente. O enquadramento legal distingue obrigações legais, normas técnicas, recomendações e boas práticas, com diploma e artigo. Fornecedores: registo central com referência permanente SCM-FORN001, SCM-FORN002… (nome comercial e denominação legal separados, n.º fiscal internacional, morada, fonte e data de verificação), suporte para a Amazon e para vendedores terceiros da Amazon.es sem herdarem os dados da Amazon, prevenção de duplicados, associação a materiais SCM-MAT e a lotes de compra e atualização em lote com revisão antes de gravar. Número de inscrição na Ordem dos Engenheiros nos documentos, em letra pequena. Botões Encargos, Fiscalização e Balanço anual afastados. Estado das encomendas com o passo «Embalado» à parte (cor própria e filtro «Embalados» no estado e no histórico públicos). Cartão de identificação com a encomenda e a quantidade do lote (ou «Unidade n de N» nos números de série). Rodapé de aviso. A indicação da versão já não abre as atualizações: o botão «Atualizações» fica ao lado de «Parâmetros». Publicação no GitHub: os tokens ficam guardados neste dispositivo logo que são colados, «Publicar a app» a partir do zip ou do html (envia só o que mudou e renova a cache do telemóvel) e publicação automática opcional do estado e do histórico. Botão «Pré-visualizar cartão» na ficha de segurança e «Pré-visualizar» no cartão: mostram o cartão a tamanho real, com marca de água, sem criar nem guardar nada. Cartão de segurança em folheto de 2 páginas (A5, A6 ou DL): dados técnicos na primeira e indicações de segurança na segunda, com os riscos e as verificações da ficha traduzidos em cuidados de utilização em frases simples (por exemplo «Evitar impactos fortes e utilização que possa provocar a quebra da peça.») e os dados do fabricante, com a base legal em letra pequena; pré-visualização e PDF para imprimir. O cartão de identificação passa a ser um cartão à parte, só com identificação, encomenda e quantidade, também com pré-visualização. O cartão de segurança traduz os riscos e as verificações da ficha em cuidados de utilização em linguagem simples («Não expor a temperaturas elevadas.», «Verificar regularmente o estado do produto.», etc.) e termina com o bloco do fabricante. Todas as referências de produto (SCM-P…) terminam em «por impressão 3D em material termoplástico», também as novas ou editadas. Referências: botão «Exportar para o FIZ», com o ficheiro CSV de importação de artigos no formato do FIZ (a referência vai à frente da designação). Correções: em Materiais, a compra escrita em «Rastreabilidade» sem carregar em «Juntar lote» já não se perde ao guardar (e os lotes passam a poder ser editados); a nota escrita na ficha de segurança sem «＋ Nota» também fica guardada; o lote da embalagem em uso fica registado na produção. «Guardar» passou a manter o cartão aberto (material, artigo, fornecedor, ocorrência, ação, referência e falhas de produção) e há «Guardar e sair» para fechar; guardar um registo novo e voltar a guardar atualiza-o, não o duplica. Os custos lançados no Balanço («Custos que a app não regista»: software e outros custos operacionais do ano) passam a ser diluídos no preço por hora de máquina, com um teto em % da produção (Parâmetros) para o valor por unidade não subir muito. O cartão de segurança passou a ter uma só página, só com os cuidados de utilização e os dados do fabricante.
- **3.9** — Materiais internos com referência sequencial SCM-MAT-001… (filamentos, embalagens e outros); embalagem diluída no orçamento (Comercial); informação técnica e rastreabilidade por material, ligada à ficha de segurança; Materiais e stock com separadores, pesquisa e páginas sem scroll.
- **3.8** — Gerador de cartões de informação e segurança por referência SCM-P: formatos 90×50, A7, A6 e personalizado; preenchimento automático a partir da ficha (nunca inventa); avisos só dos riscos identificados; pré-visualização igual ao PDF; versões, rascunho/aprovado e indicação de cartão desatualizado.
- **3.7** — O produto SCM-P001 passa a chamar-se «Porta-Chaves Oval personalizado por impressão 3D».
- **3.6** — O lote nasce quando a encomenda é aceite (Encomendado); cada encomenda pode usar número de série (um por unidade) em vez de lote; cartão de identificação com série diferente em cada cartão.
- **3.5** — Ficha de segurança simplificada com seletores (categoria, materiais, utilização, riscos com gravidade, probabilidade e estado, motivos, limitações técnicas, informação ao cliente), conclusão automática editável e PDF por secções.
- **3.4** — Ficha de segurança: cada verificação ou ensaio tem três estados (Realizado, Não realizado, Não aplicável), com resumo automático na ficha e no PDF.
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
