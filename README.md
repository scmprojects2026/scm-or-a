# SCM Projects OrçaPrint3D

**Versão atual: 3.0** (aparece no canto do cabeçalho da aplicação). Ao publicar uma versão nova, o número da CACHE em `sw.js` acompanha-a (`scm-orca-3.0`, `scm-orca-3.1`, ...).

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

- **3.0** — Falhas contadas em peças e diluídas no orçamento seguinte; referência por tipo de produto ao passar a Encomendado (SCM-P0001 produto, SCM-PROT0001 protótipo, SCM-S0001 serviço; cada tipo de artigo mantém sempre a mesma referência e a numeração só avança para tipos novos); separador «Referências» só para consulta, com o guia das famílias do CAE 22260; editar a descrição de um orçamento aberto atualiza-o em vez de criar uma cópia; o botão «Copiar link» do histórico público passou a funcionar também com o endereço do repositório e tem alternativa para copiar à mão; o diálogo do Produzido deixa de perguntar se as placas foram produzidas. No Produzido as falhas contam-se só em peças: prejuízo = peças falhadas × custo por peça do orçamento (sem placas inteiras nem placas de reposição). Na Faturação há um gráfico mensal de receitas, falhas e lucro. No quadro «A peça» há uma nota verde ou vermelha que diz se a descrição cabe no CAE 22260. Também: desfazer pagamento, produção e encomenda a partir de qualquer estado; renumerar as referências por data; botão «Faturar no FIZ» depois de produzido; as falhas só se diluem em orçamentos com quantidade igual ou superior à da encomenda que falhou.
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
- **1.9** — Todas as versões anteriores à numeração.
