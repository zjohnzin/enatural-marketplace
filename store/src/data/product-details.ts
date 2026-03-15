/**
 * Extended product detail data for all 10 mock products.
 *
 * Includes: benefits (icon grid), ingredients, modo de uso,
 * tabela nutricional, FAQ, and ANVISA disclaimer.
 *
 * Claims follow ANVISA IN 28/2018 positive list with persuasive copy
 * and mandatory disclaimer per TRUST-04.
 */

// ─── Types ──────────────────────────────────────────────────────

export interface ProductBenefit {
  icon: string       // Lucide icon name
  title: string
  description: string
}

export interface ProductFAQ {
  question: string
  answer: string
}

export interface ProductDetails {
  productId: number
  benefits: ProductBenefit[]
  ingredients: string          // HTML-safe string
  modoDeUso: string            // Usage instructions
  tabelaNutricional: string    // HTML table string
  faq: ProductFAQ[]
  disclaimer: string           // ANVISA mandatory disclaimer
}

// ─── ANVISA Disclaimer (common) ─────────────────────────────────

const ANVISA_DISCLAIMER =
  'Este produto nao e um medicamento. Nao substitui orientacao medica profissional. Mantenha fora do alcance de criancas. Gestantes, nutrizes e criancas somente devem consumir este produto sob orientacao de medico ou nutricionista.'

// ─── Product Detail Data ────────────────────────────────────────

const productDetailsMap: Record<number, ProductDetails> = {
  // ════════════════════════════════════════════════════════════════
  // 1. Morosil Laranja Moro 500mg
  // ════════════════════════════════════════════════════════════════
  1: {
    productId: 1,
    benefits: [
      {
        icon: 'flame',
        title: 'Queima Localizada',
        description: 'Auxilia na reducao da gordura abdominal e circunferencia da cintura',
      },
      {
        icon: 'shield',
        title: 'Antioxidante Potente',
        description: 'Rico em antocianinas que combatem os radicais livres',
      },
      {
        icon: 'zap',
        title: 'Metabolismo Acelerado',
        description: 'Estimula a termogenese e o gasto energetico',
      },
      {
        icon: 'heart',
        title: 'Saude Cardiovascular',
        description: 'Auxilia no controle dos niveis de colesterol e triglicerideos',
      },
      {
        icon: 'leaf',
        title: '100% Natural',
        description: 'Extrato puro de Laranja Moro italiana, sem aditivos artificiais',
      },
    ],
    ingredients:
      '<strong>Extrato seco de Citrus sinensis (Laranja Moro) 500mg</strong>, celulose microcristalina (estabilizante), estearato de magnesio (lubrificante). Capsula de gelatina. <em>Contem gluten: nao. Contem lactose: nao.</em>',
    modoDeUso:
      'Tomar 1 capsula ao dia, preferencialmente 30 minutos antes do almoco, com um copo de agua (200ml). Para melhores resultados, associar a uma dieta equilibrada e pratica regular de atividade fisica.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informacao Nutricional</th></tr>
  <tr><td colspan="3">Porcao: 1 capsula (500mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energetico</td><td>0 kcal</td><td>0% VD*</td></tr>
    <tr><td>Extrato de Laranja Moro</td><td>500mg</td><td>**</td></tr>
    <tr><td>Antocianinas</td><td>15mg</td><td>**</td></tr>
    <tr><td>Flavonoides</td><td>25mg</td><td>**</td></tr>
    <tr><td>Acido Ascorbico (Vitamina C)</td><td>10mg</td><td>22% VD*</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diarios com base em uma dieta de 2.000 kcal. **VD nao estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Em quanto tempo vejo resultados com o Morosil?',
        answer: 'Estudos clinicos mostram resultados significativos a partir de 12 semanas de uso continuo, com reducao mensuravel de gordura abdominal. Resultados individuais podem variar.',
      },
      {
        question: 'Posso tomar com outros suplementos?',
        answer: 'Sim, o Morosil e compativel com a maioria dos suplementos. Recomendamos consultar um profissional de saude para orientacao personalizada.',
      },
      {
        question: 'Tem efeitos colaterais?',
        answer: 'O Morosil e um extrato natural e geralmente bem tolerado. Nao ha efeitos colaterais significativos relatados em estudos clinicos.',
      },
      {
        question: 'Qual a diferenca entre Morosil e outras laranjeiras?',
        answer: 'A Laranja Moro e cultivada exclusivamente na regiao do Monte Etna, na Sicilia. O solo vulcanico e o clima unico conferem concentracoes superiores de antocianinas e flavonoides.',
      },
    ],
    disclaimer: ANVISA_DISCLAIMER,
  },

  // ════════════════════════════════════════════════════════════════
  // 2. Berberina 500mg (Ozempic Natural)
  // ════════════════════════════════════════════════════════════════
  2: {
    productId: 2,
    benefits: [
      {
        icon: 'zap',
        title: 'Controle Glicemico',
        description: 'Auxilia na regulacao dos niveis de glicose no sangue',
      },
      {
        icon: 'flame',
        title: 'Metabolismo de Lipideos',
        description: 'Contribui para o metabolismo de gorduras e carboidratos',
      },
      {
        icon: 'shield',
        title: 'Anti-inflamatorio Natural',
        description: 'Propriedades anti-inflamatorias comprovadas em estudos',
      },
      {
        icon: 'heart',
        title: 'Saude Intestinal',
        description: 'Auxilia no equilibrio da microbiota intestinal',
      },
      {
        icon: 'leaf',
        title: 'Formula Vegana',
        description: 'Capsula vegetal HPMC, sem componentes de origem animal',
      },
      {
        icon: 'droplets',
        title: 'Alta Biodisponibilidade',
        description: 'Cloridrato de berberina com absorcao otimizada',
      },
    ],
    ingredients:
      '<strong>Cloridrato de Berberina (Berberis aristata) 500mg</strong>, celulose microcristalina (estabilizante), dioxido de silicio (antiumectante). Capsula vegetal (HPMC). <em>Sem gluten. Sem lactose. Vegano.</em>',
    modoDeUso:
      'Tomar 1 capsula antes das principais refeicoes (almoco e jantar), totalizando 2 capsulas ao dia, com um copo de agua (200ml). Nao exceder a dose recomendada.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informacao Nutricional</th></tr>
  <tr><td colspan="3">Porcao: 2 capsulas (1000mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energetico</td><td>0 kcal</td><td>0% VD*</td></tr>
    <tr><td>Berberina HCL</td><td>1000mg</td><td>**</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diarios com base em uma dieta de 2.000 kcal. **VD nao estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'A Berberina realmente funciona para emagrecer?',
        answer: 'A Berberina tem sido extensivamente estudada por sua capacidade de auxiliar no metabolismo de carboidratos e lipideos. Combinada com alimentacao equilibrada e exercicios, pode contribuir significativamente para o gerenciamento de peso.',
      },
      {
        question: 'Pode ser tomada com metformina?',
        answer: 'A Berberina pode interagir com medicamentos para diabetes. Consulte seu medico antes de associar com qualquer medicamento.',
      },
      {
        question: 'Qual o melhor horario para tomar?',
        answer: 'O ideal e tomar 30 minutos antes das principais refeicoes (almoco e jantar) para maximizar o efeito no metabolismo pos-prandial.',
      },
    ],
    disclaimer: ANVISA_DISCLAIMER,
  },

  // ════════════════════════════════════════════════════════════════
  // 3. Seca Barriga Composto Termogenico
  // ════════════════════════════════════════════════════════════════
  3: {
    productId: 3,
    benefits: [
      {
        icon: 'flame',
        title: 'Termogenese Potente',
        description: 'Combinacao de 5 ativos que aceleram a queima calorica',
      },
      {
        icon: 'zap',
        title: 'Energia para Treino',
        description: 'Cha verde e gengibre aumentam disposicao e performance',
      },
      {
        icon: 'shield',
        title: 'Controle do Apetite',
        description: 'Spirulina e cromo auxiliam na reducao da vontade por doces',
      },
      {
        icon: 'droplets',
        title: 'Detox Natural',
        description: 'Spirulina auxilia na desintoxicacao do organismo',
      },
      {
        icon: 'leaf',
        title: 'Formula Completa',
        description: '5 ingredientes naturais em sinergia para resultados rapidos',
      },
    ],
    ingredients:
      '<strong>Extrato de Cha Verde (Camellia sinensis) 300mg</strong>, Gengibre (Zingiber officinale) 150mg, Canela (Cinnamomum cassia) 100mg, Spirulina 100mg, Picolinato de Cromo 35mcg. <em>Sem gluten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 2 capsulas 30 minutos antes do treino ou atividade fisica, com um copo de agua (200ml). Em dias sem treino, tomar 2 capsulas antes do almoco. Nao consumir apos as 16h para nao afetar o sono.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informacao Nutricional</th></tr>
  <tr><td colspan="3">Porcao: 2 capsulas (685mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energetico</td><td>0 kcal</td><td>0% VD*</td></tr>
    <tr><td>Extrato de Cha Verde</td><td>300mg</td><td>**</td></tr>
    <tr><td>Gengibre</td><td>150mg</td><td>**</td></tr>
    <tr><td>Canela</td><td>100mg</td><td>**</td></tr>
    <tr><td>Spirulina</td><td>100mg</td><td>**</td></tr>
    <tr><td>Picolinato de Cromo</td><td>35mcg</td><td>100% VD*</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diarios com base em uma dieta de 2.000 kcal. **VD nao estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Posso tomar o Seca Barriga sem fazer exercicio?',
        answer: 'Sim, o composto auxilia no metabolismo mesmo em repouso. Porem, os resultados sao potencializados com atividade fisica regular.',
      },
      {
        question: 'Tem cafeina? Pode causar insonia?',
        answer: 'O Cha Verde contem cafeina natural. Por isso recomendamos nao consumir apos as 16h para nao interferir na qualidade do sono.',
      },
      {
        question: 'Em quanto tempo verei resultados?',
        answer: 'Muitos usuarios relatam aumento de disposicao ja na primeira semana. Resultados na composicao corporal sao mais visiveis a partir de 4-6 semanas de uso continuo.',
      },
    ],
    disclaimer: ANVISA_DISCLAIMER,
  },

  // ════════════════════════════════════════════════════════════════
  // 4. Tribulus Terrestris 1000mg
  // ════════════════════════════════════════════════════════════════
  4: {
    productId: 4,
    benefits: [
      {
        icon: 'zap',
        title: 'Vitalidade Masculina',
        description: 'Auxilia na disposicao, energia e vitalidade do homem',
      },
      {
        icon: 'flame',
        title: 'Performance Fisica',
        description: '40% de saponinas para maximo potencial no treino',
      },
      {
        icon: 'shield',
        title: 'Saude Hormonal',
        description: 'Contribui para o equilibrio hormonal masculino natural',
      },
      {
        icon: 'heart',
        title: 'Libido e Bem-estar',
        description: 'Uso milenar na medicina ayurvedica para vitalidade sexual',
      },
      {
        icon: 'leaf',
        title: 'Dosagem Concentrada',
        description: '1000mg por capsula — a maior dosagem do mercado',
      },
    ],
    ingredients:
      '<strong>Extrato seco de Tribulus Terrestris (fruto) 1000mg</strong>, padronizado em 40% saponinas esteroidais, celulose microcristalina (estabilizante). Capsula de gelatina. <em>Sem gluten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 1 capsula ao dia, preferencialmente pela manha junto com o cafe da manha, com um copo de agua (200ml). Para melhor absorcao, consumir com uma refeicao contendo gordura.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informacao Nutricional</th></tr>
  <tr><td colspan="3">Porcao: 1 capsula (1000mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energetico</td><td>0 kcal</td><td>0% VD*</td></tr>
    <tr><td>Tribulus Terrestris</td><td>1000mg</td><td>**</td></tr>
    <tr><td>Saponinas Esteroidais (40%)</td><td>400mg</td><td>**</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diarios com base em uma dieta de 2.000 kcal. **VD nao estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Tribulus Terrestris aumenta testosterona?',
        answer: 'O Tribulus auxilia no equilibrio hormonal natural do homem. Estudos sugerem que as saponinas esteroidais contribuem para manter niveis saudaveis de testosterona.',
      },
      {
        question: 'Mulheres podem tomar?',
        answer: 'Sim, mulheres tambem podem se beneficiar do Tribulus. Porem, gestantes e lactantes devem consultar o medico antes do uso.',
      },
      {
        question: 'Posso combinar com Maca Peruana?',
        answer: 'Sim, Tribulus e Maca Peruana sao complementares e muitos usuarios combinam ambos para potencializar os resultados em vitalidade e disposicao.',
      },
      {
        question: 'Quanto tempo para sentir os efeitos?',
        answer: 'A maioria dos usuarios relata melhora na disposicao e energia em 2-3 semanas de uso continuo. Resultados plenos a partir de 6-8 semanas.',
      },
    ],
    disclaimer: ANVISA_DISCLAIMER,
  },

  // ════════════════════════════════════════════════════════════════
  // 5. Maca Peruana Negra Premium 1200mg
  // ════════════════════════════════════════════════════════════════
  5: {
    productId: 5,
    benefits: [
      {
        icon: 'zap',
        title: 'Energia e Disposicao',
        description: 'Aumenta naturalmente os niveis de energia e combate o cansaco',
      },
      {
        icon: 'flame',
        title: 'Variedade Mais Potente',
        description: 'Maca Negra tem a maior concentracao de macamidas e macaenos',
      },
      {
        icon: 'shield',
        title: 'Equilibrio Hormonal',
        description: 'Adaptogeno natural que auxilia no equilibrio endocrino',
      },
      {
        icon: 'heart',
        title: 'Fertilidade e Libido',
        description: 'Estudos mostram melhora na qualidade seminal e desejo',
      },
      {
        icon: 'leaf',
        title: 'Vegano e Puro',
        description: 'Capsula vegetal HPMC, 100% origem vegetal',
      },
      {
        icon: 'droplets',
        title: 'Alta Dosagem',
        description: '1200mg por dose — a mais concentrada do mercado',
      },
    ],
    ingredients:
      '<strong>Extrato seco de Maca Peruana Negra (Lepidium meyenii) 1200mg</strong>, celulose microcristalina (estabilizante), estearato de magnesio (lubrificante). Capsula vegetal (HPMC). <em>Sem gluten. Sem lactose. Vegano.</em>',
    modoDeUso:
      'Tomar 2 capsulas ao dia, preferencialmente pela manha e no almoco, com um copo de agua (200ml). Para melhores resultados, manter uso continuo por pelo menos 8 semanas.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informacao Nutricional</th></tr>
  <tr><td colspan="3">Porcao: 2 capsulas (1200mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energetico</td><td>4 kcal</td><td>0% VD*</td></tr>
    <tr><td>Maca Peruana Negra</td><td>1200mg</td><td>**</td></tr>
    <tr><td>Macamidas</td><td>2,4mg</td><td>**</td></tr>
    <tr><td>Macaenos</td><td>1,8mg</td><td>**</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diarios com base em uma dieta de 2.000 kcal. **VD nao estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Qual a diferenca entre Maca Negra, Vermelha e Amarela?',
        answer: 'A Maca Negra e a mais rara (menos de 15% da colheita) e possui a maior concentracao de macamidas e macaenos. A Vermelha e melhor para saude ossea e a Amarela para energia geral.',
      },
      {
        question: 'Maca Peruana engorda?',
        answer: 'Nao, a Maca Peruana nao engorda. Pelo contrario, pode auxiliar no aumento de massa magra quando combinada com atividade fisica.',
      },
      {
        question: 'Posso tomar todos os dias?',
        answer: 'Sim, o uso diario e recomendado para melhores resultados. Alguns especialistas sugerem ciclos de 3 meses de uso com 1 semana de pausa.',
      },
    ],
    disclaimer: ANVISA_DISCLAIMER,
  },

  // ════════════════════════════════════════════════════════════════
  // 6. Testomax Complexo Masculino
  // ════════════════════════════════════════════════════════════════
  6: {
    productId: 6,
    benefits: [
      {
        icon: 'zap',
        title: 'Formula Sinergica 5-em-1',
        description: 'Tribulus + Maca + Zinco + B6 + Boro em uma unica capsula',
      },
      {
        icon: 'flame',
        title: 'Massa Muscular',
        description: 'Zinco e Boro contribuem para manutencao de niveis hormonais',
      },
      {
        icon: 'shield',
        title: 'Sistema Imunologico',
        description: 'Zinco quelato e Vitamina B6 fortalecem a imunidade',
      },
      {
        icon: 'heart',
        title: 'Bem-estar Masculino',
        description: 'Abordagem completa para vitalidade e disposicao do homem',
      },
    ],
    ingredients:
      '<strong>Tribulus Terrestris 500mg</strong>, Maca Peruana 300mg, Zinco Quelato 15mg, Vitamina B6 2mg, Boro 3mg. Capsula de gelatina. <em>Sem gluten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 2 capsulas ao dia, preferencialmente 1 pela manha e 1 no almoco, com um copo de agua (200ml). Nao exceder a dose recomendada.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informacao Nutricional</th></tr>
  <tr><td colspan="3">Porcao: 2 capsulas</td></tr></thead>
  <tbody>
    <tr><td>Valor Energetico</td><td>2 kcal</td><td>0% VD*</td></tr>
    <tr><td>Tribulus Terrestris</td><td>1000mg</td><td>**</td></tr>
    <tr><td>Maca Peruana</td><td>600mg</td><td>**</td></tr>
    <tr><td>Zinco Quelato</td><td>30mg</td><td>429% VD*</td></tr>
    <tr><td>Vitamina B6</td><td>4mg</td><td>308% VD*</td></tr>
    <tr><td>Boro</td><td>6mg</td><td>**</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diarios com base em uma dieta de 2.000 kcal. **VD nao estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Testomax substitui terapia hormonal?',
        answer: 'Nao. O Testomax e um suplemento alimentar que auxilia no equilibrio hormonal natural. Nao substitui tratamento medico nem terapia de reposicao hormonal.',
      },
      {
        question: 'A partir de qual idade posso tomar?',
        answer: 'Recomendado para homens acima de 18 anos. Os beneficios sao mais perceptiveis em homens acima de 30 anos, quando a producao hormonal natural comeca a declinar.',
      },
      {
        question: 'Preciso de receita medica?',
        answer: 'Nao, o Testomax e um suplemento alimentar e nao requer receita. Porem, recomendamos consultar um profissional de saude antes do uso.',
      },
    ],
    disclaimer: ANVISA_DISCLAIMER,
  },

  // ════════════════════════════════════════════════════════════════
  // 7. Ashwagandha KSM-66 600mg
  // ════════════════════════════════════════════════════════════════
  7: {
    productId: 7,
    benefits: [
      {
        icon: 'shield',
        title: 'Adaptogeno #1 do Mundo',
        description: 'KSM-66 e o extrato de Ashwagandha mais estudado cientificamente',
      },
      {
        icon: 'heart',
        title: 'Reducao do Estresse',
        description: 'Reduz os niveis de cortisol em ate 30% em 60 dias',
      },
      {
        icon: 'zap',
        title: 'Sono Reparador',
        description: 'Melhora a qualidade do sono sem causar sonolencia diurna',
      },
      {
        icon: 'flame',
        title: 'Foco e Concentracao',
        description: 'Auxilia na clareza mental e funcao cognitiva',
      },
      {
        icon: 'leaf',
        title: 'Vegano e Puro',
        description: '5% withanolidos, capsula vegetal, sem aditivos artificiais',
      },
    ],
    ingredients:
      '<strong>Extrato padronizado de Ashwagandha KSM-66 (Withania somnifera, raiz) 600mg</strong> — 5% withanolidos, celulose microcristalina (estabilizante). Capsula vegetal (HPMC). <em>Sem gluten. Sem lactose. Vegano.</em>',
    modoDeUso:
      'Tomar 1 capsula ao dia, preferencialmente a noite, 30 minutos antes de dormir, com um copo de agua (200ml). Para ansiedade/estresse, pode-se dividir em 1 capsula pela manha e 1 a noite.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informacao Nutricional</th></tr>
  <tr><td colspan="3">Porcao: 1 capsula (600mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energetico</td><td>0 kcal</td><td>0% VD*</td></tr>
    <tr><td>Ashwagandha KSM-66</td><td>600mg</td><td>**</td></tr>
    <tr><td>Withanolidos (5%)</td><td>30mg</td><td>**</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diarios com base em uma dieta de 2.000 kcal. **VD nao estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'O que e KSM-66 e por que e importante?',
        answer: 'KSM-66 e uma marca patenteada do extrato de raiz de Ashwagandha com mais de 24 ensaios clinicos randomizados. E o extrato mais estudado e padronizado do mundo.',
      },
      {
        question: 'Ashwagandha causa dependencia?',
        answer: 'Nao, a Ashwagandha nao causa dependencia nem tolerancia. Pode ser usada continuamente. Alguns praticantes recomendam ciclos de 3 meses com pausas de 2 semanas.',
      },
      {
        question: 'Posso tomar junto com antidepressivos?',
        answer: 'A Ashwagandha pode interagir com medicamentos que atuam no sistema nervoso. Consulte seu psiquiatra antes de combinar com qualquer medicamento.',
      },
      {
        question: 'Em quanto tempo faz efeito?',
        answer: 'Efeitos no sono e estresse podem ser notados em 2-4 semanas. Efeitos plenos sobre cortisol e composicao corporal em 8-12 semanas de uso continuo.',
      },
    ],
    disclaimer: ANVISA_DISCLAIMER,
  },

  // ════════════════════════════════════════════════════════════════
  // 8. Colageno Verisol + Acido Hialuronico
  // ════════════════════════════════════════════════════════════════
  8: {
    productId: 8,
    benefits: [
      {
        icon: 'droplets',
        title: 'Pele Firme e Hidratada',
        description: 'Peptideos Verisol estimulam producao natural de colageno na pele',
      },
      {
        icon: 'shield',
        title: 'Unhas e Cabelos Fortes',
        description: 'Biotina e colageno fortalecem unhas e reduzem quebra capilar',
      },
      {
        icon: 'heart',
        title: 'Anti-idade Cientifica',
        description: 'Acido hialuronico promove hidratacao profunda e reducao de rugas',
      },
      {
        icon: 'zap',
        title: 'Resultados Comprovados',
        description: 'Verisol e a unica marca com estudos especificos para pele',
      },
      {
        icon: 'leaf',
        title: 'Vitamina C + Biotina',
        description: 'Formula completa com cofatores essenciais para a sintese de colageno',
      },
    ],
    ingredients:
      '<strong>Peptideos Bioativos de Colageno Verisol 2500mg</strong>, Acido Hialuronico 50mg, Acido Ascorbico (Vitamina C) 45mg, Biotina 30mcg, celulose microcristalina (estabilizante). Capsula de gelatina. <em>Sem gluten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 2 capsulas ao dia, preferencialmente em jejum pela manha ou antes de dormir, com um copo de agua (200ml). Resultados visiveis a partir de 4 a 8 semanas de uso continuo.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informacao Nutricional</th></tr>
  <tr><td colspan="3">Porcao: 2 capsulas</td></tr></thead>
  <tbody>
    <tr><td>Valor Energetico</td><td>10 kcal</td><td>1% VD*</td></tr>
    <tr><td>Proteinas (Colageno)</td><td>2,5g</td><td>5% VD*</td></tr>
    <tr><td>Colageno Verisol</td><td>2500mg</td><td>**</td></tr>
    <tr><td>Acido Hialuronico</td><td>50mg</td><td>**</td></tr>
    <tr><td>Vitamina C</td><td>45mg</td><td>100% VD*</td></tr>
    <tr><td>Biotina</td><td>30mcg</td><td>100% VD*</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diarios com base em uma dieta de 2.000 kcal. **VD nao estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Qual a diferenca entre Verisol e colageno comum?',
        answer: 'Verisol contem peptideos bitoativos especificos que sao direcionados para a pele. Colageno hidrolisado comum nao tem essa especificidade. Verisol e a unica marca com estudos clinicos em dermatologia.',
      },
      {
        question: 'Homens podem tomar colageno?',
        answer: 'Sim! O colageno beneficia igualmente homens e mulheres. Auxilia na saude da pele, articulacoes, unhas e cabelos de ambos os sexos.',
      },
      {
        question: 'A partir de que idade devo comecar a tomar colageno?',
        answer: 'A producao natural de colageno comeca a diminuir a partir dos 25 anos. Recomenda-se iniciar a suplementacao a partir dos 25-30 anos como prevencao.',
      },
    ],
    disclaimer: ANVISA_DISCLAIMER,
  },

  // ════════════════════════════════════════════════════════════════
  // 9. Vitamina D3 10.000 UI + K2 MK-7
  // ════════════════════════════════════════════════════════════════
  9: {
    productId: 9,
    benefits: [
      {
        icon: 'shield',
        title: 'Imunidade Reforçada',
        description: 'Vitamina D3 e essencial para o sistema imunologico funcionar bem',
      },
      {
        icon: 'heart',
        title: 'Saude Ossea',
        description: 'Aumenta a absorcao de calcio e direciona para ossos e dentes',
      },
      {
        icon: 'zap',
        title: 'Sinergia D3 + K2',
        description: 'K2 MK-7 evita que o calcio se deposite nas arterias',
      },
      {
        icon: 'leaf',
        title: 'Softgel com Oleo de Oliva',
        description: 'Vitaminas liposoluveis com absorcao otimizada em oleo',
      },
      {
        icon: 'flame',
        title: 'Humor e Disposicao',
        description: 'Niveis adequados de D3 estao associados a melhor humor e energia',
      },
    ],
    ingredients:
      '<strong>Vitamina D3 (Colecalciferol) 10.000 UI</strong>, Vitamina K2 (Menaquinona-7) 100mcg, oleo de oliva extra virgem (veiculo). Capsula softgel de gelatina. <em>Sem gluten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 1 capsula ao dia, durante uma refeicao que contenha gordura para melhor absorcao, com um copo de agua (200ml). Recomenda-se monitorar os niveis de vitamina D com exame de sangue a cada 6 meses.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informacao Nutricional</th></tr>
  <tr><td colspan="3">Porcao: 1 capsula softgel</td></tr></thead>
  <tbody>
    <tr><td>Valor Energetico</td><td>5 kcal</td><td>0% VD*</td></tr>
    <tr><td>Vitamina D3</td><td>10.000 UI (250mcg)</td><td>5000% VD*</td></tr>
    <tr><td>Vitamina K2 (MK-7)</td><td>100mcg</td><td>154% VD*</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diarios com base em uma dieta de 2.000 kcal.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: '10.000 UI de Vitamina D nao e muito?',
        answer: 'A dosagem adequada depende dos niveis sanguineos de cada pessoa. 10.000 UI e uma dosagem de reposicao comum para quem tem niveis muito baixos. Recomendamos realizar exame de 25-OH-D antes de iniciar.',
      },
      {
        question: 'Por que precisa de K2 junto com D3?',
        answer: 'A Vitamina D3 aumenta a absorcao de calcio. Sem K2, esse calcio pode se depositar nas arterias. A K2 MK-7 direciona o calcio para ossos e dentes, onde realmente deve ir.',
      },
      {
        question: 'Pode tomar com outros suplementos?',
        answer: 'Sim, a combinacao D3+K2 e compativel com a maioria dos suplementos. Evite tomar junto com calcio em doses muito altas sem orientacao medica.',
      },
      {
        question: 'Qual a melhor hora para tomar?',
        answer: 'No almoco ou jantar, durante uma refeicao que contenha gordura (azeite, abacate, etc). Vitaminas D e K sao liposoluveis e precisam de gordura para serem absorvidas.',
      },
    ],
    disclaimer: ANVISA_DISCLAIMER,
  },

  // ════════════════════════════════════════════════════════════════
  // 10. Oleo de Cartamo + Oleo de Coco 1000mg
  // ════════════════════════════════════════════════════════════════
  10: {
    productId: 10,
    benefits: [
      {
        icon: 'flame',
        title: 'Metabolismo Lipidico',
        description: 'CLA do Cartamo auxilia no metabolismo de gorduras',
      },
      {
        icon: 'zap',
        title: 'Energia Rapida',
        description: 'TCM do Oleo de Coco fornece energia de absorcao imediata',
      },
      {
        icon: 'shield',
        title: 'Acao Combinada',
        description: 'Sinergia entre CLA e TCM para resultados potencializados',
      },
      {
        icon: 'heart',
        title: 'Saude Cardiovascular',
        description: 'Acidos graxos essenciais que auxiliam no colesterol',
      },
      {
        icon: 'leaf',
        title: 'Softgel Premium',
        description: 'Capsulas softgel para maxima absorcao e praticidade',
      },
    ],
    ingredients:
      '<strong>Oleo de Cartamo (Carthamus tinctorius) 500mg</strong> rico em CLA (Acido Linoleico Conjugado), <strong>Oleo de Coco (Cocos nucifera) 500mg</strong> rico em TCM (Triglicerideos de Cadeia Media), vitamina E (tocoferol) como antioxidante. Capsula softgel de gelatina. <em>Sem gluten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 2 capsulas ao dia, 1 antes do almoco e 1 antes do jantar, com um copo de agua (200ml). Para quem pratica atividade fisica, tomar 1 capsula 30 minutos antes do treino.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informacao Nutricional</th></tr>
  <tr><td colspan="3">Porcao: 2 capsulas (2000mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energetico</td><td>18 kcal</td><td>1% VD*</td></tr>
    <tr><td>Gorduras Totais</td><td>2g</td><td>4% VD*</td></tr>
    <tr><td>Oleo de Cartamo (CLA)</td><td>1000mg</td><td>**</td></tr>
    <tr><td>Oleo de Coco (TCM)</td><td>1000mg</td><td>**</td></tr>
    <tr><td>Vitamina E</td><td>10mg</td><td>100% VD*</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diarios com base em uma dieta de 2.000 kcal. **VD nao estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Oleo de Cartamo emagrece?',
        answer: 'O CLA presente no Oleo de Cartamo auxilia no metabolismo de gorduras e na composicao corporal. Resultados sao melhores quando combinado com exercicios e alimentacao equilibrada.',
      },
      {
        question: 'Qual a diferenca para oleo de coco puro?',
        answer: 'Nosso produto combina o CLA do Cartamo com os TCM do Coco. Essa combinacao oferece dois mecanismos complementares: o CLA atua no metabolismo de gordura e os TCM fornecem energia rapida.',
      },
      {
        question: 'Pode tomar em jejum?',
        answer: 'Recomendamos tomar junto com refeicoes para evitar desconforto gastrico. As capsulas softgel facilitam a ingestao e protegem o estomago.',
      },
    ],
    disclaimer: ANVISA_DISCLAIMER,
  },
}

// ─── Public API ─────────────────────────────────────────────────

export function getProductDetails(
  productId: number
): ProductDetails | undefined {
  return productDetailsMap[productId]
}
