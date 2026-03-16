---
status: complete
phase: 02-core-store-purchase-funnel
source: 02-01-SUMMARY.md, 02-02-SUMMARY.md, 02-03-SUMMARY.md, 02-04-SUMMARY.md
started: 2026-03-16T01:35:00Z
updated: 2026-03-16T03:30:00Z
---

## Current Test

number: done
name: UAT complete
awaiting: none

## Tests

### 1. Navegar catalogo com filtros e busca
expected: Acesse /produtos. Veja grid de produtos com badges CRO. Filtre por categoria, busque por nome, ordene por preco — tudo reage em tempo real.
result: pass

### 2. Pagina de produto completa
expected: Clique em um produto. Veja: galeria com carousel/thumbnails, nome/preco De-Por com desconto, seletor de kit (1/3/5 potes) com 3-potes pre-selecionado, botao COMPRAR, trust badges, beneficios com icones, tabs (Ingredientes/Modo de Uso/Tabela), avaliacoes com estrelas, FAQ accordion, produtos relacionados.
result: pass

### 3. Selecao de kit atualiza preco
expected: Na pagina de produto, clique em kits diferentes (1 pote, 3 potes, 5 potes). O preco De/Por e o desconto % atualizam dinamicamente a cada selecao.
result: pass

### 4. Adicionar ao carrinho e mini cart drawer
expected: Clique COMPRAR AGORA. Toast aparece no topo confirmando. Drawer do carrinho abre pela direita mostrando: item com imagem/nome/kit/preco, controles de quantidade (+/-), botao remover, barra de frete gratis, subtotal, e botao "Finalizar Compra".
result: pass

### 5. Carrinho persiste entre paginas
expected: Adicione um produto ao carrinho. Navegue para outra pagina (ex: homepage). O badge do carrinho no header ainda mostra a quantidade. Recarregue a pagina (F5) — o carrinho ainda esta la.
result: pass

### 6. Pagina do carrinho completa (/carrinho)
expected: Acesse /carrinho. Veja layout com itens do carrinho a esquerda e resumo a direita (desktop). Teste o cupom BEMVINDO10 — aplica 10% de desconto. Veja produtos recomendados abaixo.
result: pass

### 7. Mobile: Sticky CTA e WhatsApp
expected: No celular, na pagina de produto, role para baixo passando o botao COMPRAR original. Um CTA sticky aparece fixo no rodape com o preco do kit selecionado. O botao WhatsApp flutuante esta visivel sem sobrepor o CTA sticky.
result: pass

### 8. Cookie banner LGPD
expected: Abra o site em aba anonima. Banner de cookies aparece no rodape com opcoes "Aceitar" e "Rejeitar". Ao aceitar, banner desaparece e nao volta ao recarregar. Ao rejeitar, banner fecha tambem.
result: pass

### 9. Paginas legais e footer compliance
expected: Clique em "Politica de Privacidade" ou "Termos de Uso" no footer. Paginas abrem com conteudo legal formatado. O footer mostra CNPJ, endereco, WhatsApp, email, e selos de seguranca (SSL, Compra Protegida, LGPD).
result: pass (issue found and fixed — textos legais sem acentuação corrigidos em privacidade/page.tsx e termos/page.tsx)

### 10. Header busca e navegacao
expected: No header, clique no icone de busca. Digite o nome de um produto — dropdown aparece com resultados. Clique em um resultado — navega para a pagina do produto. O badge do carrinho mostra a quantidade atual.
result: pass (issue found and fixed — busca mobile não mostrava dropdown por overflow-hidden no container, corrigido em header.tsx)

## Summary

total: 10
passed: 10
issues: 2 (both fixed)
pending: 0
skipped: 0

## Gaps

None — all issues found during UAT were fixed inline:
1. Acentuação nas páginas legais (privacidade + termos) — reescrita completa com diacríticos corretos
2. Busca mobile não exibia dropdown — overflow condicional (visible quando aberto, hidden quando fechado)
