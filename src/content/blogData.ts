export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  publishedAt: string;
  readTime: string;
  category: string;
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "revisao-da-vida-toda-2026",
    title: "Revisão da Vida Toda: O que mudou em 2026?",
    excerpt:
      "Entenda as diretrizes atuais dos tribunais superiores e como elas impactam a análise de cálculo de aposentadorias.",
    date: "12 Mar, 2026",
    publishedAt: "2026-03-12",
    readTime: "5 min",
    category: "Direito Previdenciário",
    content: `
      <p>A "Revisão da Vida Toda" continua sendo um dos temas mais debatidos no Direito Previdenciário. A discussão envolve a possibilidade de considerar contribuições anteriores a julho de 1994 no cálculo do benefício, conforme o entendimento firmado pelos tribunais superiores.</p>
      <h3>Quando a análise é indicada?</h3>
      <p>Em regra, o estudo técnico é relevante para segurados que possuíam salários de contribuição expressivos antes do Plano Real e cujos benefícios se enquadram nas regras de transição aplicáveis, observados os prazos decadenciais.</p>
      <h3>Importância do cálculo prévio</h3>
      <p>É indispensável realizar um cálculo previdenciário detalhado antes de qualquer medida administrativa ou judicial. Nem toda revisão resulta em acréscimo: em determinados cenários, a inclusão de períodos antigos pode reduzir a média contributiva.</p>
      <p>Procure orientação jurídica especializada para avaliar a viabilidade técnica do seu histórico contributivo.</p>
    `,
  },
  {
    slug: "planejamento-sucessorio-familiar",
    title: "Planejamento Sucessório: Organização patrimonial e prevenção de litígios",
    excerpt:
      "Conheça os instrumentos jurídicos disponíveis para organizar a sucessão familiar com segurança e previsibilidade.",
    date: "05 Fev, 2026",
    publishedAt: "2026-02-05",
    readTime: "7 min",
    category: "Direito Civil",
    content: `
      <p>Muitas famílias brasileiras enfrentam processos de inventário longos e onerosos por ausência de organização prévia. O planejamento sucessório reúne instrumentos lícitos do Direito Civil para estruturar a transmissão patrimonial ainda em vida.</p>
      <h3>Instrumentos jurídicos habituais</h3>
      <ul>
        <li><strong>Doação com reserva de usufruto:</strong> Permite organizar a titularidade dos bens preservando o uso e os frutos pelos doadores.</li>
        <li><strong>Estruturas societárias patrimoniais:</strong> Adequadas a determinados perfis familiares para governança e administração de bens.</li>
        <li><strong>Testamento:</strong> Garante que a vontade do titular seja formalizada dentro dos limites da legítima prevista no Código Civil.</li>
      </ul>
      <p>Cada estrutura familiar possui particularidades fiscais e civis que exigem análise individualizada.</p>
    `,
  },
  {
    slug: "auxilio-doenca-novas-regras",
    title: "Benefício por Incapacidade Temporária: Cuidados na análise documental",
    excerpt:
      "Saiba quais informações médicas e documentais são exigidas pelo INSS nos requerimentos via Atestmed e perícia presencial.",
    date: "20 Jan, 2026",
    publishedAt: "2026-01-20",
    readTime: "4 min",
    category: "Direito Previdenciário",
    content: `
      <p>O INSS consolidou a análise documental remota (Atestmed) para pedidos de Benefício por Incapacidade Temporária (antigo auxílio-doença), coexistindo com a perícia médica presencial quando necessária.</p>
      <h3>O que é o Atestmed?</h3>
      <p>Trata-se do procedimento de avaliação por meio do envio digital de atestados e relatórios médicos ou odontológicos pelo Meu INSS, dispensando a perícia presencial dentro dos limites regulamentares vigentes.</p>
      <h3>Requisitos essenciais do documento médico</h3>
      <p>Para evitar indeferimentos por falha formal, o relatório deve estar legível, sem rasuras, contendo identificação completa do paciente, data de emissão, diagnóstico (CID ou descrição clínica), prazo estimado de afastamento, assinatura e registro profissional (CRM/CRO).</p>
    `,
  },
];
