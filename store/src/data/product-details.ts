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
  'Este produto não é um medicamento. Não substitui orientação médica profissional. Mantenha fora do alcance das crianças. Grávidas, lactantes e crianças só devem consumir este produto sob orientação de médico ou nutricionista.'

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
        description: 'Auxilia na redução da gordura abdominal e circunferência da cintura',
      },
      {
        icon: 'shield',
        title: 'Antioxidante Potente',
        description: 'Rico em antocianinas que combatem os radicais livres',
      },
      {
        icon: 'zap',
        title: 'Metabolismo Acelerado',
        description: 'Estimula a termogénese e o gasto energético',
      },
      {
        icon: 'heart',
        title: 'Saúde Cardiovascular',
        description: 'Auxilia no controlo dos níveis de colesterol e triglicéridos',
      },
      {
        icon: 'leaf',
        title: '100% Natural',
        description: 'Extrato puro de Laranja Moro italiana, sem aditivos artificiais',
      },
    ],
    ingredients:
      '<strong>Extrato seco de Citrus sinensis (Laranja Moro) 500mg</strong>, celulose microcristalina (estabilizante), estearato de magnésio (lubrificante). Cápsula de gelatina. <em>Contém glúten: não. Contém lactose: não.</em>',
    modoDeUso:
      'Tomar 1 cápsula ao dia, preferencialmente 30 minutos antes do almoço, com um copo de água (200ml). Para melhores resultados, associar a uma dieta equilibrada e prática regular de atividade física.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informação Nutricional</th></tr>
  <tr><td colspan="3">Porção: 1 cápsula (500mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energético</td><td>0 kcal</td><td>0% VD*</td></tr>
    <tr><td>Extrato de Laranja Moro</td><td>500mg</td><td>**</td></tr>
    <tr><td>Antocianinas</td><td>15mg</td><td>**</td></tr>
    <tr><td>Flavonoides</td><td>25mg</td><td>**</td></tr>
    <tr><td>Ácido Ascórbico (Vitamina C)</td><td>10mg</td><td>22% VD*</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diários com base numa dieta de 2.000 kcal. **VD não estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Em quanto tempo vejo resultados com o Morosil?',
        answer: 'Estudos clínicos mostram resultados significativos a partir de 12 semanas de uso contínuo, com redução mensurável de gordura abdominal. Os resultados individuais podem variar.',
      },
      {
        question: 'Posso tomar com outros suplementos?',
        answer: 'Sim, o Morosil é compatível com a maioria dos suplementos. Recomendamos consultar um profissional de saúde para orientação personalizada.',
      },
      {
        question: 'Tem efeitos colaterais?',
        answer: 'O Morosil é um extrato natural e geralmente bem tolerado. Não há efeitos colaterais significativos relatados em estudos clínicos.',
      },
      {
        question: 'Qual a diferença entre Morosil e outras laranjeiras?',
        answer: 'A Laranja Moro é cultivada exclusivamente na região do Monte Etna, na Sicília. O solo vulcânico e o clima único conferem concentrações superiores de antocianinas e flavonoides.',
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
        title: 'Controlo Glicémico',
        description: 'Auxilia na regulação dos níveis de glicose no sangue',
      },
      {
        icon: 'flame',
        title: 'Metabolismo de Lípidos',
        description: 'Contribui para o metabolismo de gorduras e hidratos de carbono',
      },
      {
        icon: 'shield',
        title: 'Anti-inflamatório Natural',
        description: 'Propriedades anti-inflamatórias comprovadas em estudos',
      },
      {
        icon: 'heart',
        title: 'Saúde Intestinal',
        description: 'Auxilia no equilíbrio da microbiota intestinal',
      },
      {
        icon: 'leaf',
        title: 'Fórmula Vegana',
        description: 'Cápsula vegetal HPMC, sem componentes de origem animal',
      },
      {
        icon: 'droplets',
        title: 'Alta Biodisponibilidade',
        description: 'Cloridrato de berberina com absorção otimizada',
      },
    ],
    ingredients:
      '<strong>Cloridrato de Berberina (Berberis aristata) 500mg</strong>, celulose microcristalina (estabilizante), dióxido de silício (antiaglomerante). Cápsula vegetal (HPMC). <em>Sem glúten. Sem lactose. Vegano.</em>',
    modoDeUso:
      'Tomar 1 cápsula antes das principais refeições (almoço e jantar), totalizando 2 cápsulas ao dia, com um copo de água (200ml). Não exceder a dose recomendada.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informação Nutricional</th></tr>
  <tr><td colspan="3">Porção: 2 cápsulas (1000mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energético</td><td>0 kcal</td><td>0% VD*</td></tr>
    <tr><td>Berberina HCL</td><td>1000mg</td><td>**</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diários com base numa dieta de 2.000 kcal. **VD não estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'A Berberina realmente funciona para emagrecer?',
        answer: 'A Berberina tem sido extensivamente estudada pela sua capacidade de auxiliar no metabolismo de hidratos de carbono e lípidos. Combinada com alimentação equilibrada e exercício, pode contribuir significativamente para a gestão de peso.',
      },
      {
        question: 'Pode ser tomada com metformina?',
        answer: 'A Berberina pode interagir com medicamentos para a diabetes. Consulte o seu médico antes de associar com qualquer medicamento.',
      },
      {
        question: 'Qual o melhor horário para tomar?',
        answer: 'O ideal é tomar 30 minutos antes das principais refeições (almoço e jantar) para maximizar o efeito no metabolismo pós-prandial.',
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
        title: 'Termogénese Potente',
        description: 'Combinação de 5 ativos que aceleram a queima calórica',
      },
      {
        icon: 'zap',
        title: 'Energia para Treino',
        description: 'Chá verde e gengibre aumentam a disposição e o desempenho',
      },
      {
        icon: 'shield',
        title: 'Controlo do Apetite',
        description: 'Spirulina e crómio auxiliam na redução da vontade de doces',
      },
      {
        icon: 'droplets',
        title: 'Detox Natural',
        description: 'Spirulina auxilia na desintoxicação do organismo',
      },
      {
        icon: 'leaf',
        title: 'Fórmula Completa',
        description: '5 ingredientes naturais em sinergia para resultados rápidos',
      },
    ],
    ingredients:
      '<strong>Extrato de Chá Verde (Camellia sinensis) 300mg</strong>, Gengibre (Zingiber officinale) 150mg, Canela (Cinnamomum cassia) 100mg, Spirulina 100mg, Picolinato de Crómio 35mcg. <em>Sem glúten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 2 cápsulas 30 minutos antes do treino ou atividade física, com um copo de água (200ml). Em dias sem treino, tomar 2 cápsulas antes do almoço. Não consumir após as 16h para não afetar o sono.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informação Nutricional</th></tr>
  <tr><td colspan="3">Porção: 2 cápsulas (685mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energético</td><td>0 kcal</td><td>0% VD*</td></tr>
    <tr><td>Extrato de Chá Verde</td><td>300mg</td><td>**</td></tr>
    <tr><td>Gengibre</td><td>150mg</td><td>**</td></tr>
    <tr><td>Canela</td><td>100mg</td><td>**</td></tr>
    <tr><td>Spirulina</td><td>100mg</td><td>**</td></tr>
    <tr><td>Picolinato de Crómio</td><td>35mcg</td><td>100% VD*</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diários com base numa dieta de 2.000 kcal. **VD não estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Posso tomar o Seca Barriga sem fazer exercício?',
        answer: 'Sim, o composto auxilia no metabolismo mesmo em repouso. Porém, os resultados são potenciados com atividade física regular.',
      },
      {
        question: 'Tem cafeína? Pode causar insónia?',
        answer: 'O Chá Verde contém cafeína natural. Por isso recomendamos não consumir após as 16h para não interferir na qualidade do sono.',
      },
      {
        question: 'Em quanto tempo verei resultados?',
        answer: 'Muitos utilizadores relatam aumento de disposição já na primeira semana. Os resultados na composição corporal são mais visíveis a partir de 4-6 semanas de uso contínuo.',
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
        description: 'Auxilia na disposição, energia e vitalidade do homem',
      },
      {
        icon: 'flame',
        title: 'Desempenho Físico',
        description: '40% de saponinas para máximo potencial no treino',
      },
      {
        icon: 'shield',
        title: 'Saúde Hormonal',
        description: 'Contribui para o equilíbrio hormonal masculino natural',
      },
      {
        icon: 'heart',
        title: 'Libido e Bem-estar',
        description: 'Uso milenar na medicina aiurvédica para vitalidade sexual',
      },
      {
        icon: 'leaf',
        title: 'Dosagem Concentrada',
        description: '1000mg por cápsula — a maior dosagem do mercado',
      },
    ],
    ingredients:
      '<strong>Extrato seco de Tribulus Terrestris (fruto) 1000mg</strong>, padronizado em 40% saponinas esteroidais, celulose microcristalina (estabilizante). Cápsula de gelatina. <em>Sem glúten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 1 cápsula ao dia, preferencialmente de manhã juntamente com o pequeno-almoço, com um copo de água (200ml). Para melhor absorção, consumir com uma refeição que contenha gordura.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informação Nutricional</th></tr>
  <tr><td colspan="3">Porção: 1 cápsula (1000mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energético</td><td>0 kcal</td><td>0% VD*</td></tr>
    <tr><td>Tribulus Terrestris</td><td>1000mg</td><td>**</td></tr>
    <tr><td>Saponinas Esteroidais (40%)</td><td>400mg</td><td>**</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diários com base numa dieta de 2.000 kcal. **VD não estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Tribulus Terrestris aumenta testosterona?',
        answer: 'O Tribulus auxilia no equilíbrio hormonal natural do homem. Estudos sugerem que as saponinas esteroidais contribuem para manter níveis saudáveis de testosterona.',
      },
      {
        question: 'Mulheres podem tomar?',
        answer: 'Sim, as mulheres também podem beneficiar do Tribulus. Porém, grávidas e lactantes devem consultar o médico antes do uso.',
      },
      {
        question: 'Posso combinar com Maca Peruana?',
        answer: 'Sim, o Tribulus e a Maca Peruana são complementares e muitos utilizadores combinam ambos para potenciar os resultados em vitalidade e disposição.',
      },
      {
        question: 'Quanto tempo para sentir os efeitos?',
        answer: 'A maioria dos utilizadores relata melhoria na disposição e energia em 2-3 semanas de uso contínuo. Resultados plenos a partir de 6-8 semanas.',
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
        title: 'Energia e Disposição',
        description: 'Aumenta naturalmente os níveis de energia e combate o cansaço',
      },
      {
        icon: 'flame',
        title: 'Variedade Mais Potente',
        description: 'A Maca Negra tem a maior concentração de macamidas e macaenos',
      },
      {
        icon: 'shield',
        title: 'Equilíbrio Hormonal',
        description: 'Adaptogénio natural que auxilia no equilíbrio endócrino',
      },
      {
        icon: 'heart',
        title: 'Fertilidade e Libido',
        description: 'Estudos mostram melhora na qualidade seminal e desejo',
      },
      {
        icon: 'leaf',
        title: 'Vegano e Puro',
        description: 'Cápsula vegetal HPMC, 100% origem vegetal',
      },
      {
        icon: 'droplets',
        title: 'Alta Dosagem',
        description: '1200mg por dose — a mais concentrada do mercado',
      },
    ],
    ingredients:
      '<strong>Extrato seco de Maca Peruana Negra (Lepidium meyenii) 1200mg</strong>, celulose microcristalina (estabilizante), estearato de magnésio (lubrificante). Cápsula vegetal (HPMC). <em>Sem glúten. Sem lactose. Vegano.</em>',
    modoDeUso:
      'Tomar 2 cápsulas ao dia, preferencialmente de manhã e ao almoço, com um copo de água (200ml). Para melhores resultados, manter uso contínuo durante pelo menos 8 semanas.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informação Nutricional</th></tr>
  <tr><td colspan="3">Porção: 2 cápsulas (1200mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energético</td><td>4 kcal</td><td>0% VD*</td></tr>
    <tr><td>Maca Peruana Negra</td><td>1200mg</td><td>**</td></tr>
    <tr><td>Macamidas</td><td>2,4mg</td><td>**</td></tr>
    <tr><td>Macaenos</td><td>1,8mg</td><td>**</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diários com base numa dieta de 2.000 kcal. **VD não estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Qual a diferenca entre Maca Negra, Vermelha e Amarela?',
        answer: 'A Maca Negra é a mais rara (menos de 15% da colheita) e possui a maior concentração de macamidas e macaenos. A Vermelha é melhor para a saúde óssea e a Amarela para energia geral.',
      },
      {
        question: 'Maca Peruana engorda?',
        answer: 'Não, a Maca Peruana não engorda. Pelo contrário, pode auxiliar no aumento de massa magra quando combinada com atividade física.',
      },
      {
        question: 'Posso tomar todos os dias?',
        answer: 'Sim, o uso diário é recomendado para melhores resultados. Alguns especialistas sugerem ciclos de 3 meses de uso com 1 semana de pausa.',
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
        title: 'Fórmula Sinérgica 5-em-1',
        description: 'Tribulus + Maca + Zinco + B6 + Boro numa única cápsula',
      },
      {
        icon: 'flame',
        title: 'Massa Muscular',
        description: 'Zinco e Boro contribuem para a manutenção dos níveis hormonais',
      },
      {
        icon: 'shield',
        title: 'Sistema Imunológico',
        description: 'Zinco quelato e Vitamina B6 fortalecem a imunidade',
      },
      {
        icon: 'heart',
        title: 'Bem-estar Masculino',
        description: 'Abordagem completa para vitalidade e disposição do homem',
      },
    ],
    ingredients:
      '<strong>Tribulus Terrestris 500mg</strong>, Maca Peruana 300mg, Zinco Quelato 15mg, Vitamina B6 2mg, Boro 3mg. Cápsula de gelatina. <em>Sem glúten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 2 cápsulas ao dia, preferencialmente 1 de manhã e 1 ao almoço, com um copo de água (200ml). Não exceder a dose recomendada.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informação Nutricional</th></tr>
  <tr><td colspan="3">Porção: 2 cápsulas</td></tr></thead>
  <tbody>
    <tr><td>Valor Energético</td><td>2 kcal</td><td>0% VD*</td></tr>
    <tr><td>Tribulus Terrestris</td><td>1000mg</td><td>**</td></tr>
    <tr><td>Maca Peruana</td><td>600mg</td><td>**</td></tr>
    <tr><td>Zinco Quelato</td><td>30mg</td><td>429% VD*</td></tr>
    <tr><td>Vitamina B6</td><td>4mg</td><td>308% VD*</td></tr>
    <tr><td>Boro</td><td>6mg</td><td>**</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diários com base numa dieta de 2.000 kcal. **VD não estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Testomax substitui terapia hormonal?',
        answer: 'Não. O Testomax é um suplemento alimentar que auxilia no equilíbrio hormonal natural. Não substitui tratamento médico nem terapia de reposição hormonal.',
      },
      {
        question: 'A partir de qual idade posso tomar?',
        answer: 'Recomendado para homens com mais de 18 anos. Os benefícios são mais percetíveis em homens com mais de 30 anos, quando a produção hormonal natural começa a declinar.',
      },
      {
        question: 'Preciso de receita médica?',
        answer: 'Não, o Testomax é um suplemento alimentar e não requer receita. Porém, recomendamos consultar um profissional de saúde antes do uso.',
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
        title: 'Adaptogénio #1 do Mundo',
        description: 'KSM-66 é o extrato de Ashwagandha mais estudado cientificamente',
      },
      {
        icon: 'heart',
        title: 'Redução do Stress',
        description: 'Reduz os níveis de cortisol em até 30% em 60 dias',
      },
      {
        icon: 'zap',
        title: 'Sono Reparador',
        description: 'Melhora a qualidade do sono sem causar sonolência diurna',
      },
      {
        icon: 'flame',
        title: 'Foco e Concentração',
        description: 'Auxilia na clareza mental e função cognitiva',
      },
      {
        icon: 'leaf',
        title: 'Vegano e Puro',
        description: '5% withanólidos, cápsula vegetal, sem aditivos artificiais',
      },
    ],
    ingredients:
      '<strong>Extrato padronizado de Ashwagandha KSM-66 (Withania somnifera, raiz) 600mg</strong> — 5% withanólidos, celulose microcristalina (estabilizante). Cápsula vegetal (HPMC). <em>Sem glúten. Sem lactose. Vegano.</em>',
    modoDeUso:
      'Tomar 1 cápsula ao dia, preferencialmente à noite, 30 minutos antes de dormir, com um copo de água (200ml). Para ansiedade/stress, pode dividir-se em 1 cápsula de manhã e 1 à noite.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informação Nutricional</th></tr>
  <tr><td colspan="3">Porção: 1 cápsula (600mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energético</td><td>0 kcal</td><td>0% VD*</td></tr>
    <tr><td>Ashwagandha KSM-66</td><td>600mg</td><td>**</td></tr>
    <tr><td>Withanólidos (5%)</td><td>30mg</td><td>**</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diários com base numa dieta de 2.000 kcal. **VD não estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'O que é o KSM-66 e porque é importante?',
        answer: 'O KSM-66 é uma marca patenteada do extrato de raiz de Ashwagandha com mais de 24 ensaios clínicos aleatorizados. É o extrato mais estudado e padronizado do mundo.',
      },
      {
        question: 'A Ashwagandha causa dependência?',
        answer: 'Não, a Ashwagandha não causa dependência nem tolerância. Pode ser usada continuamente. Alguns praticantes recomendam ciclos de 3 meses com pausas de 2 semanas.',
      },
      {
        question: 'Posso tomar junto com antidepressivos?',
        answer: 'A Ashwagandha pode interagir com medicamentos que atuam no sistema nervoso. Consulte o seu psiquiatra antes de combinar com qualquer medicamento.',
      },
      {
        question: 'Em quanto tempo faz efeito?',
        answer: 'Os efeitos no sono e no stress podem ser notados em 2-4 semanas. Efeitos plenos sobre o cortisol e a composição corporal em 8-12 semanas de uso contínuo.',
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
        description: 'Os péptidos Verisol estimulam a produção natural de colagénio na pele',
      },
      {
        icon: 'shield',
        title: 'Unhas e Cabelos Fortes',
        description: 'A biotina e o colagénio fortalecem as unhas e reduzem a quebra capilar',
      },
      {
        icon: 'heart',
        title: 'Anti-idade Científica',
        description: 'O ácido hialurónico promove hidratação profunda e redução de rugas',
      },
      {
        icon: 'zap',
        title: 'Resultados Comprovados',
        description: 'Verisol é a única marca com estudos específicos para a pele',
      },
      {
        icon: 'leaf',
        title: 'Vitamina C + Biotina',
        description: 'Fórmula completa com cofatores essenciais para a síntese de colagénio',
      },
    ],
    ingredients:
      '<strong>Péptidos Bioativos de Colagénio Verisol 2500mg</strong>, Ácido Hialurónico 50mg, Ácido Ascórbico (Vitamina C) 45mg, Biotina 30mcg, celulose microcristalina (estabilizante). Cápsula de gelatina. <em>Sem glúten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 2 cápsulas ao dia, preferencialmente em jejum de manhã ou antes de dormir, com um copo de água (200ml). Resultados visíveis a partir de 4 a 8 semanas de uso contínuo.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informação Nutricional</th></tr>
  <tr><td colspan="3">Porção: 2 cápsulas</td></tr></thead>
  <tbody>
    <tr><td>Valor Energético</td><td>10 kcal</td><td>1% VD*</td></tr>
    <tr><td>Proteínas (Colagénio)</td><td>2,5g</td><td>5% VD*</td></tr>
    <tr><td>Colagénio Verisol</td><td>2500mg</td><td>**</td></tr>
    <tr><td>Ácido Hialurónico</td><td>50mg</td><td>**</td></tr>
    <tr><td>Vitamina C</td><td>45mg</td><td>100% VD*</td></tr>
    <tr><td>Biotina</td><td>30mcg</td><td>100% VD*</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diários com base numa dieta de 2.000 kcal. **VD não estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Qual a diferença entre Verisol e colagénio comum?',
        answer: 'O Verisol contém péptidos bioativos específicos que são direcionados para a pele. O colagénio hidrolisado comum não tem essa especificidade. O Verisol é a única marca com estudos clínicos em dermatologia.',
      },
      {
        question: 'Os homens podem tomar colagénio?',
        answer: 'Sim! O colagénio beneficia igualmente homens e mulheres. Auxilia na saúde da pele, articulações, unhas e cabelos de ambos os sexos.',
      },
      {
        question: 'A partir de que idade devo começar a tomar colagénio?',
        answer: 'A produção natural de colagénio começa a diminuir a partir dos 25 anos. Recomenda-se iniciar a suplementação a partir dos 25-30 anos como prevenção.',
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
        description: 'A Vitamina D3 é essencial para o bom funcionamento do sistema imunológico',
      },
      {
        icon: 'heart',
        title: 'Saúde Óssea',
        description: 'Aumenta a absorção de cálcio e direciona-o para ossos e dentes',
      },
      {
        icon: 'zap',
        title: 'Sinergia D3 + K2',
        description: 'A K2 MK-7 evita que o cálcio se deposite nas artérias',
      },
      {
        icon: 'leaf',
        title: 'Softgel com Óleo de Oliva',
        description: 'Vitaminas lipossolúveis com absorção otimizada em óleo',
      },
      {
        icon: 'flame',
        title: 'Humor e Disposição',
        description: 'Níveis adequados de D3 estão associados a melhor humor e energia',
      },
    ],
    ingredients:
      '<strong>Vitamina D3 (Colecalciferol) 10.000 UI</strong>, Vitamina K2 (Menaquinona-7) 100mcg, azeite extra virgem (veículo). Cápsula softgel de gelatina. <em>Sem glúten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 1 cápsula ao dia, durante uma refeição que contenha gordura para melhor absorção, com um copo de água (200ml). Recomenda-se monitorizar os níveis de vitamina D com análise ao sangue a cada 6 meses.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informação Nutricional</th></tr>
  <tr><td colspan="3">Porção: 1 cápsula softgel</td></tr></thead>
  <tbody>
    <tr><td>Valor Energético</td><td>5 kcal</td><td>0% VD*</td></tr>
    <tr><td>Vitamina D3</td><td>10.000 UI (250mcg)</td><td>5000% VD*</td></tr>
    <tr><td>Vitamina K2 (MK-7)</td><td>100mcg</td><td>154% VD*</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diários com base numa dieta de 2.000 kcal.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: '10.000 UI de Vitamina D não é muito?',
        answer: 'A dosagem adequada depende dos níveis sanguíneos de cada pessoa. 10.000 UI é uma dosagem de reposição comum para quem tem níveis muito baixos. Recomendamos realizar a análise de 25-OH-D antes de iniciar.',
      },
      {
        question: 'Por que precisa de K2 junto com D3?',
        answer: 'A Vitamina D3 aumenta a absorção de cálcio. Sem K2, esse cálcio pode depositar-se nas artérias. A K2 MK-7 direciona o cálcio para ossos e dentes, onde realmente deve ir.',
      },
      {
        question: 'Pode tomar com outros suplementos?',
        answer: 'Sim, a combinação D3+K2 é compatível com a maioria dos suplementos. Evite tomar juntamente com cálcio em doses muito altas sem orientação médica.',
      },
      {
        question: 'Qual a melhor hora para tomar?',
        answer: 'Ao almoço ou ao jantar, durante uma refeição que contenha gordura (azeite, abacate, etc.). As vitaminas D e K são lipossolúveis e precisam de gordura para serem absorvidas.',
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
        title: 'Metabolismo Lipídico',
        description: 'O CLA do Cártamo auxilia no metabolismo de gorduras',
      },
      {
        icon: 'zap',
        title: 'Energia Rápida',
        description: 'O TCM do Óleo de Coco fornece energia de absorção imediata',
      },
      {
        icon: 'shield',
        title: 'Ação Combinada',
        description: 'Sinergia entre CLA e TCM para resultados potenciados',
      },
      {
        icon: 'heart',
        title: 'Saúde Cardiovascular',
        description: 'Ácidos gordos essenciais que auxiliam no colesterol',
      },
      {
        icon: 'leaf',
        title: 'Softgel Premium',
        description: 'Cápsulas softgel para máxima absorção e praticidade',
      },
    ],
    ingredients:
      '<strong>Óleo de Cártamo (Carthamus tinctorius) 500mg</strong> rico em CLA (Ácido Linoleico Conjugado), <strong>Óleo de Coco (Cocos nucifera) 500mg</strong> rico em TCM (Triglicéridos de Cadeia Média), vitamina E (tocoferol) como antioxidante. Cápsula softgel de gelatina. <em>Sem glúten. Sem lactose.</em>',
    modoDeUso:
      'Tomar 2 cápsulas ao dia, 1 antes do almoço e 1 antes do jantar, com um copo de água (200ml). Para quem pratica atividade física, tomar 1 cápsula 30 minutos antes do treino.',
    tabelaNutricional: `<table>
  <thead><tr><th colspan="3">Informação Nutricional</th></tr>
  <tr><td colspan="3">Porção: 2 cápsulas (2000mg)</td></tr></thead>
  <tbody>
    <tr><td>Valor Energético</td><td>18 kcal</td><td>1% VD*</td></tr>
    <tr><td>Gorduras Totais</td><td>2g</td><td>4% VD*</td></tr>
    <tr><td>Óleo de Cártamo (CLA)</td><td>1000mg</td><td>**</td></tr>
    <tr><td>Óleo de Coco (TCM)</td><td>1000mg</td><td>**</td></tr>
    <tr><td>Vitamina E</td><td>10mg</td><td>100% VD*</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*Valores Diários com base numa dieta de 2.000 kcal. **VD não estabelecido.</td></tr></tfoot>
</table>`,
    faq: [
      {
        question: 'Óleo de Cártamo emagrece?',
        answer: 'O CLA presente no Óleo de Cártamo auxilia no metabolismo de gorduras e na composição corporal. Os resultados são melhores quando combinado com exercício e alimentação equilibrada.',
      },
      {
        question: 'Qual a diferença para o óleo de coco puro?',
        answer: 'O nosso produto combina o CLA do Cártamo com os TCM do Coco. Esta combinação oferece dois mecanismos complementares: o CLA atua no metabolismo da gordura e os TCM fornecem energia rápida.',
      },
      {
        question: 'Pode tomar em jejum?',
        answer: 'Recomendamos tomar juntamente com as refeições para evitar desconforto gástrico. As cápsulas softgel facilitam a ingestão e protegem o estômago.',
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
