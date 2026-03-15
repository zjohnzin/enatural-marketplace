# Yampi Dashboard Configuration Guide

Guia completo para configurar Order Bump, Upsell 1-click, Cashback e Recuperacao de Carrinho no painel Yampi para a loja GE Naturais.

## Pre-requisitos

1. Acesso ao painel Yampi: https://app.yampi.com.br
2. Loja configurada com alias `ge-natural`
3. Produtos cadastrados e ativos

---

## 1. Order Bump (YAMPI-01)

O Order Bump exibe um produto complementar na pagina de checkout, incentivando o cliente a adicionar mais um item ao pedido.

### Configuracao

1. Acesse: **Painel > Vendas > Order Bump**
2. Clique em **"Criar Order Bump"**
3. Preencha:
   - **Produto principal:** Selecione o produto que o cliente esta comprando (ex: "Morosil Laranja Moro 3 Potes")
   - **Produto do Order Bump:** Selecione o complementar (ex: "Cha Detox Premium")
   - **Desconto:** Defina um percentual atrativo (recomendado: 15-20% OFF)
   - **Texto da oferta:** Ex: "Adicione o Cha Detox e potencialize seus resultados!"
   - **Posicao:** Abaixo do resumo do pedido (padrao)
4. Ative o Order Bump
5. Teste fazendo uma compra de teste

### Estrategia recomendada

- Kits de 3 potes como principal -> oferecer produto unitario complementar
- Produtos de categorias complementares (Emagrecimento + Energia)
- Desconto entre 15-20% para incentivar a adicao

---

## 2. Upsell 1-Click (YAMPI-02)

Oferta pos-compra: apos o cliente finalizar o pedido, uma oferta 1-click aparece antes da pagina de confirmacao.

### Configuracao

1. Acesse: **Painel > Vendas > Upsell**
2. Clique em **"Criar Upsell"**
3. Preencha:
   - **Produto de origem:** O produto que o cliente acabou de comprar
   - **Produto de upsell:** O produto a ser oferecido (maior margem ou produto premium)
   - **Desconto:** Recomendado 20-30% OFF (a oferta precisa ser irresistivel)
   - **Headline:** Ex: "Oferta Exclusiva! So para voce!"
   - **Descricao:** Beneficios do produto + urgencia
   - **Botao:** "SIM, QUERO!" (1 click para aceitar, cobrado automaticamente)
   - **Timer:** Ativar contagem regressiva (5 minutos)
4. Ative o Upsell

### Estrategia recomendada

- Cliente comprou 1 pote -> oferecer upgrade para kit de 3
- Cliente comprou kit de 3 -> oferecer produto complementar premium
- Sempre usar desconto agressivo (o cliente ja esta com cartao em maos)

---

## 3. Cashback (YAMPI-03)

Credito que o cliente recebe apos a compra para usar em pedidos futuros.

### Configuracao

1. Acesse: **Painel > Marketing > Cashback**
2. Clique em **"Configurar Cashback"**
3. Preencha:
   - **Percentual de cashback:** Recomendado 5-10% do valor do pedido
   - **Pedido minimo:** R$ 100,00 (para incentivar ticket medio maior)
   - **Expiracao:** 30 dias apos a compra
   - **Forma de credito:** Cupom automatico enviado por e-mail
4. Ative o Cashback

### Como funciona para o cliente

1. Compra acima do pedido minimo
2. Recebe e-mail com credito de cashback (cupom)
3. Usa o cupom no proximo pedido dentro do prazo de validade
4. Desconto aplicado automaticamente no checkout

### Observacoes

- O cashback e pago como desconto na proxima compra (nao e dinheiro devolvido)
- Clientes reincidentes geram maior LTV
- Acompanhar taxa de resgate em Painel > Relatorios > Cashback

---

## 4. Recuperacao de Carrinho (YAMPI-04)

Recupera clientes que abandonaram o checkout antes de finalizar a compra. Usa os canais nativos do Yampi (e-mail, WhatsApp, SMS).

### Configuracao

1. Acesse: **Painel > Marketing > Recuperacao de Carrinho**
2. Ative a recuperacao para os canais desejados:

#### E-mail (recomendado)

| Sequencia | Timing | Desconto | Assunto sugerido |
|-----------|--------|----------|------------------|
| 1o e-mail | 30 minutos | Sem desconto | "Voce esqueceu algo no carrinho!" |
| 2o e-mail | 1 hora | 5% OFF | "Ainda da tempo! Seu carrinho esta esperando" |
| 3o e-mail | 24 horas | 10% OFF | "Ultima chance: 10% OFF no seu pedido" |

3. Configure os templates:
   - Use o editor visual do Yampi
   - Inclua: imagem do produto, nome, preco, botao "Finalizar Compra"
   - Personalize com nome do cliente (`{{nome}}`)

#### WhatsApp (recomendado)

1. Ative integracao WhatsApp em **Painel > Integracoes > WhatsApp**
2. Configure mensagem:
   - Timing: 1 hora apos abandono
   - Template: "Oi {{nome}}! Vi que voce se interessou pelo {{produto}}. Posso te ajudar a finalizar? Aqui esta seu carrinho: {{link}}"
3. Limite: 1 mensagem por abandono (evitar spam)

#### SMS (opcional)

- Timing: 2 horas apos abandono
- Mensagem curta com link do carrinho
- Custo por SMS -- avaliar ROI

### Configuracoes adicionais

- **Cupom de incentivo:** Criar cupom especifico para recuperacao (ex: "VOLTE10")
- **Limite de tentativas:** Maximo 3 contatos por abandono
- **Frequencia:** Nao enviar recuperacao para o mesmo cliente mais de 1x por semana

---

## Configuracao do .env

Para que o site Next.js se conecte com a API Yampi real (em vez de mocks), configure as seguintes variaveis de ambiente:

```bash
# .env.local (nao commitar!)
YAMPI_MERCHANT_ALIAS=ge-natural
YAMPI_USER_TOKEN=seu-token-aqui
YAMPI_USER_SECRET_KEY=sua-secret-key-aqui
YAMPI_USE_MOCKS=false
```

### Onde encontrar as credenciais

1. Acesse: **Painel Yampi > Configuracoes > API**
2. Copie:
   - **User Token:** Token de autenticacao do usuario
   - **Secret Key:** Chave secreta para requisicoes assinadas
3. O **Merchant Alias** e o slug da sua loja (visivel na URL: `https://app.yampi.com.br/ge-natural/...`)

### Variaveis publicas (podem ficar no .env)

```bash
NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD=200
NEXT_PUBLIC_YAMPI_CHECKOUT_URL=https://ge-natural.checkout.yampi.com.br
```

---

## Checklist de lancamento

- [ ] Order Bump configurado e testado com compra de teste
- [ ] Upsell 1-click configurado com produto premium
- [ ] Cashback ativado com percentual e minimo definidos
- [ ] Recuperacao de carrinho: e-mail (3 sequencias) + WhatsApp (1 mensagem)
- [ ] .env.local configurado com credenciais reais
- [ ] YAMPI_USE_MOCKS=false no ambiente de producao
- [ ] Testar fluxo completo: catalogo -> produto -> checkout -> pos-compra
