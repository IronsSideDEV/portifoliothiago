// Edite aqui: todo o conteúdo do site e do CV vem deste arquivo.
export const SITE = {
  name: "Thiago Aguiar",
  role: "Consultor SAP MM",
  tagline: "Compras, Localização Brasil e DRC NF-e em projetos SAP ECC e S/4HANA.",
  location: "São Paulo, Brasil",
  linkedin: "https://www.linkedin.com/in/SEU-PERFIL", // troque pelo link real
  company: "TH Consultoria",
};

export const STATS = [
  { value: "4x", label: "certificações SAP" },
  { value: "8+", label: "anos como consultor" },
  { value: "21", label: "recomendações recebidas" },
  { value: "5 mil+", label: "seguidores no LinkedIn" },
];

export const ABOUT = [
  "Graduado em Ciência da Computação e pós-graduado em Gerenciamento de Projetos pela FGV, com experiência em empresas nacionais e multinacionais de varejo, indústria e bens de consumo.",
  "Atuo em projetos SAP ECC e S/4HANA: implantações de ciclo completo, workshops das fases A e B, melhorias, rollouts, migrações e suporte, do levantamento de requisitos até a entrega.",
  "Domino o processo de Compras de ponta a ponta, da requisição à MIRO, e a Localização Brasil (NF-e, ICMS, IPI, ISS, PIS e COFINS). Também tenho experiência internacional na Argentina, Venezuela, Peru e Moçambique.",
];

export const MODULES = [
  { code: "MM", name: "Gestão de Materiais", text: "Compras, contratos, estoques, inventários, consignação e subcontratação." },
  { code: "DRC", name: "DRC NF-e In & Out", text: "Recebimento e emissão de NF-e, NFS-e e CT-e integrados à SEFAZ." },
  { code: "S/4", name: "ECC e S/4HANA", text: "Implantações, rollouts, migrações com LSMW e Migration Cockpit." },
  { code: "FI", name: "Integrações", text: "SD, FI, CO, PP, WM e GRC/DRC, com IDocs, BAPIs, BADIs e user exits." },
  { code: "TX", name: "Localização Brasil", text: "ICMS, IPI, ISS, PIS, COFINS e adequação à Reforma Tributária." },
  { code: "PM", name: "Gestão e métodos", text: "SAP Activate, Scrum, Kanban, KPIs e OKRs." },
];

export const TOOLS = ["FIORI", "MIRO", "MIGO", "LSMW", "Migration Cockpit", "IDocs", "BAPIs", "BADIs", "SAP Notes", "SIT/UAT", "BTP", "Joule Studio"];

export const JOBS = [
  { role: "Consultor SAP MM / DRC NF-e In & Out", org: "Lab2dev", kind: "Freelance, remoto", period: "nov. 2025 – atual", text: "Atuação em projetos SAP MM e DRC NF-e Inbound e Outbound." },
  { role: "Consultor SAP MM / DRC NF-e Inbound e Outbound", org: "Agrale S.A.", kind: "Via ITS Group", period: "out. 2025 – mar. 2026", text: "Condução do backlog de gaps do DRC, automação de CT-e/Frete e adequação à Reforma Tributária." },
  { role: "Consultor SAP MM / DRC Inbound", org: "Zobele", kind: "Via ITS Group", period: "set. 2025 – dez. 2025", text: "Implantação do DRC NF-e Inbound, BADIs customizadas e Impact Assessment da Reforma Tributária." },
  { role: "Consultor SAP MM / DRC Inbound", org: "ITS Group", kind: "Freelance", period: "jul. 2025 – mar. 2026", text: "Projetos Besni, Zobele e Agrale, apoio à pré-venda e criação de workshop interno de DRC." },
  { role: "Consultor SAP MM / DRC NF-e", org: "TH Consultoria", kind: "Autônomo, remoto", period: "mai. 2018 – atual", text: "Meu CNPJ para parcerias com consultorias e clientes finais." },
];

export const PROJECTS = [
  { client: "Besni", title: "Implementação do DRC NF-e Inbound", tags: ["DRC", "Go-live"], text: "Condução do projeto com go-live bem assistido e pós go-live com resposta rápida, segundo a líder SAP AMS do cliente." },
  { client: "Zobele", title: "DRC NF-e Inbound e Reforma Tributária", tags: ["DRC", "ABAP", "Reforma"], text: "Cenários de compra normal, Simples Nacional, entrada manual e CT-e (modelo 57). BADIs para impostos e conversão de unidades, jobs de importação em massa e workflow de validação." },
  { client: "Agrale", title: "Backlog DRC e automação de frete", tags: ["DRC", "TM", "CT-e"], text: "Automação de CT-e/Frete com e sem TM, subcontratação com controle de saldo, redeterminação de CFOP em triangulação e cálculo de diferimento." },
  { client: "Reforma Tributária", title: "Adequação dos processos de Compras", tags: ["MM", "Tax", "SIT/UAT"], text: "Impact Assessment, requisitos, especificações funcionais, testes unitários, SIT e UAT, suporte ao go-live e estabilização." },
];

export const CERTS = [
  { short: "Joule Studio Developer", date: "nov. 2026" },
  { short: "S/4HANA Cloud Private Edition - Sourcing and Procurement", date: "out. 2026" },
  { short: "Implementation Consultant - S/4HANA Cloud Public Edition - S&P", date: "out. 2026" },
  { short: "Associate - S/4HANA Sourcing and Procurement (expirou)", date: "abr. 2024" },
  { short: "SPOPC - Scrum Product Owner (Certiprof)", date: "abr. 2021" },
  { short: "ACPC - Agile Coach (Certiprof)", date: "out. 2022" },
  { short: "SFPC - Scrum Foundation (Certiprof)", date: "jun. 2020" },
];

export const EDU = [
  { name: "Fundação Getulio Vargas", detail: "Pós-graduação em Gerenciamento de Projetos", period: "2020 – 2022" },
  { name: "UNINOVE", detail: "Ciência da Computação", period: "2012 – 2015" },
];


// ---- Painel da home ----
export const BADGE_TAGS = ["MM", "DRC", "NF-e", "ICMS", "IPI", "MIRO", "S/4HANA", "ECC", "Fiori", "LSMW", "BTP", "Joule"];

export const HERO_STATS = [
  { icon: "briefcase", value: "+8 anos", label: "de experiência" },
  { icon: "trophy", value: "4x SAP", label: "Certified" },
  { icon: "globe", value: "Atuação internacional", label: "América Latina e África" },
] as const;

// mcode/msub: textos mais curtos usados só no celular (como na referência)
export type Badge = { code: string; sub: string; mcode?: string; msub?: string; full: string; date: string; href?: string; expired?: boolean };
export const BADGES: Badge[] = [
  { code: "JOULE", sub: "Studio Developer", full: "SAP Certified - Joule Studio Developer", date: "Emitida em nov. 2026 · expira em nov. 2027", href: "https://www.credly.com/badges/655b0efd-b6dc-4ca7-82bd-77f5e63eabf9/linked_in_profile" },
  { code: "S/4", sub: "Private Edition · Sourcing and Procurement", mcode: "S/4HANA", msub: "Sourcing and Procurement", full: "SAP Certified - SAP S/4HANA Cloud Private Edition - Sourcing and Procurement", date: "Emitida em out. 2026 · expira em out. 2027", href: "https://www.credly.com/badges/0262069a-db96-4666-ae75-10858d6942f2/linked_in_profile" },
  { code: "S/4", sub: "Public Edition · Implementation Consultant", mcode: "S/4HANA", msub: "Implementation Consultant", full: "SAP Certified - Implementation Consultant - SAP S/4HANA Cloud Public Edition - Sourcing and Procurement", date: "Emitida em out. 2026 · expira em out. 2027", href: "https://www.credly.com/badges/e48d0945-3637-4e4b-ad1f-ac01e5c1375c/linked_in_profile" },
  { code: "ASSOC", sub: "S/4HANA Sourcing and Procurement", full: "SAP Certified Associate - SAP S/4HANA Sourcing and Procurement", date: "Emitida em abr. 2024 · expirou em abr. 2025", href: "https://www.credly.com/badges/a5eb4f4b-633a-467b-9e42-0ad947698b36/linked_in_profile", expired: true },
  { code: "AGILE", sub: "3 certificações Certiprof", full: "SPOPC (Scrum Product Owner), ACPC (Agile Coach) e SFPC (Scrum Foundation), da Certiprof", date: "Emitidas entre 2020 e 2022" },
];

export const EDU_SHORT = [
  { title: "Pós-graduação", detail: "Gerenciamento de Projetos", school: "Fundação Getulio Vargas (FGV)", period: "2020 – 2022" },
  { title: "Ensino Superior", detail: "Ciência da Computação", school: "UNINOVE", period: "2012 – 2015" },
];

export const HOME_JOBS = [
  { role: "Consultor SAP MM / DRC NF-e", org: "Lab2dev", period: "nov. 2025 – atual" },
  { role: "Consultor SAP MM / DRC Inbound", org: "ITS Group (Agrale, Zobele, Besni)", period: "jul. 2025 – mar. 2026" },
  { role: "Consultor SAP MM / DRC NF-e", org: "TH Consultoria", period: "mai. 2018 – atual" },
];

export const DIFFS = [
  "Compras ponta a ponta e Localização Brasil",
  "Lê o código no debugger e escreve especificações cirúrgicas",
  "Projetos complexos e multinacionais",
  "Liderança colaborativa e comunicação clara",
];

export const PAST = "Também atuou em projetos na Neoris, Assaí Atacadista, InBetta e Grupo Camargo Correa (RISE), segundo as recomendações recebidas.";

// 21 recomendações recebidas no LinkedIn (trechos)
export const RECS = [
  { n: "Rafael Alvim", r: "SAP Key User e Analista Fiscal Sênior", rel: "Equipes diferentes · jan. 2026", t: "O Thiago é um consultor diferenciado, pois, desde o primeiro contato, percebe-se ser um profissional completo que, mesmo assim, sempre está disposto a aprender e a dividir seu conhecimento com seus pares." },
  { n: "Amanda Zanettin", r: "Líder SAP AMS / SAP MM", rel: "Cliente · dez. 2025", t: "Durante a implementação do DRC na Besni, ele foi uma peça fundamental para o sucesso do projeto. Tivemos uma jornada tranquila, um go live bem assistido e impecavelmente estruturado, além de um pós go live com um senso de urgência admirável." },
  { n: "Naiadi Lopes", r: "Coordenadora de Sistemas de TI", rel: "Empresas diferentes · mar. 2025", t: "Grandes projetos exigem grandes profissionais. Thiago chegou no projeto de inovação na InBetta com uma representatividade muito grande, agregando valor ao time como consultor SAP." },
  { n: "Débora Cristina Nardino", r: "Gerente de Projetos | Scrum Master | SAP Activate | PMP", rel: "Gestora direta · mar. 2025", t: "Tu é sênior no domínio técnico, na proatividade de análise de ambiente, na parceria com os ABAPs, nas documentações e no comportamento; sabe conduzir o cliente, sabe se posicionar quando devido e tem caráter." },
  { n: "Samuel B.", r: "Senior SAP Consultant MM", rel: "Mesma equipe · mar. 2025", t: "Sua expertise, dedicação e comprometimento foram fundamentais para o sucesso das entregas. Com certeza, um profissional excepcional e uma grande referência na área!" },
  { n: "Simone Gonçalves", r: "SAP Project Manager | PMO | Governance", rel: "Gestora direta · abr. 2024", t: "Foi um prazer ser Gestora do Thiago durante o seu período na Neoris, onde atuou como Funcional SAP MM. Extremamente profissional e organizado, se destaca pela proatividade, eficiência e qualidade excepcional." },
  { n: "Juliano da Silva Mendes", r: "Consultor SAP MM - WM", rel: "Empresas diferentes · jan. 2024", t: "Atuamos juntos em um projeto de implementação S/4h. O Thiago apresentou muito conhecimento técnico e capacidade para propor soluções, o que resultou em uma entrega de qualidade ao cliente, proporcionando o go live do projeto." },
  { n: "Adriana Vital", r: "Gerente de Projetos SAP | Reforma Tributária", rel: "Gestora direta · dez. 2023", t: "Sua competência funcional é verdadeiramente impressionante, destacando-se como um especialista em sua área. Demonstra generosidade notável ao compartilhar conhecimentos e orientar os clientes de maneira construtiva." },
  { n: "Bruno Monteiro", r: "Head of Business Applications", rel: "Gestor direto · dez. 2023", t: "Capacidade acima da média de adaptação a novas tecnologias, contextos e times. Em pouco tempo já dominou a missão SAP que lhe foi dada e se posicionou como referência para a área de negócio. É um profissional raro no mercado." },
  { n: "Telma Souza Militani", r: "SAP FI Lead | S/4HANA & ECC | RISE with SAP", rel: "Mesma equipe · jun. 2023", t: "Trabalhei com Thiago no projeto de implantação do RISE no Grupo Camargo Correa. Um profissional excelente! Comprometido, sério, organizado, disponível. Um perfil nato de liderança." },
  { n: "David Pacheco", r: "Comprador Técnico | SAP Ariba Coupa", rel: "Mesma equipe · jan. 2023", t: "Trabalhamos na implantação do SAP MM na empresa, e de fato um colaborador exemplar com dedicação e comprometimento num nível acima do habitual." },
  { n: "Siddhesh Nitin Ghag", r: "SAP MM | ECC-S/4HANA | Commodity Pricing Engine", rel: "Estudaram juntos · dez. 2022", t: "Thiago Aguiar is a great friend and partner in discussions related to SAP, we always help each other to go further and overcome day-to-day challenges." },
  { n: "Andreza Araújo", r: "Especialista em Gestão de Manutenção", rel: "Equipes diferentes · nov. 2022", t: "No projeto de integração de sistemas na empresa Assaí Atacadista, Thiago é extremamente parceiro, sempre pronto a compartilhar seus ensinamentos e aberto a aprender. Quando se trata de SAP, implantação de projetos, domina com maestria." },
  { n: "Lucas Rodrigues", r: "Especialista em Sistemas | Tech Lead | SAP", rel: "Mesma equipe · nov. 2022", t: "Tive uma extraordinária experiência trabalhando junto ao Thiago: companheirismo, líder e excelente em trabalho em equipe." },
  { n: "Shirlei Silva", r: "Gestão Estratégica | Planejamento Financeiro", rel: "Cliente · jul. 2022", t: "Thiago foi meu contato principal nos projetos de implementação do SAP MM. Em todos os diálogos tinha uma escuta ativa para entender os nossos problemas e então propor possíveis soluções." },
  { n: "Luiz Carlos Cardoso Junior", r: "Product Owner | Gestão de Processos", rel: "Mesma equipe · jun. 2022", t: "Um profissional muito competente e proativo, trabalha muito bem sob pressão, uma pessoa que corre sempre atrás de conhecimento e busca de novas tecnologias." },
  { n: "Juliano de Carvalho Borges", r: "Gerente de Produção | Plant Manager", rel: "Mesma equipe · mai. 2022", t: "Em um projeto de melhoria contínua com foco na redução do lead time do fluxo de compras, o Thiago teve uma participação fundamental representando o setor de TI para atingirmos a meta." },
  { n: "Hélio Catão Barboza", r: "Gerente de Projetos | PMP", rel: "Liderado pelo Thiago · mai. 2022", t: "Excelente profissional, muito qualificado e com uma visão de liderança ímpar. Sempre guiou o time para produzir resultados excelentes de forma eficaz." },
  { n: "Fábio Campos", r: "Consultor SAP MM Especialista | Localização Brasil", rel: "Liderado pelo Thiago · set. 2021", t: "Foi meu líder na frente de SAP MM no Assaí Atacadista, gerindo com excelência o time de Consultores em diversos projetos, nos quais tivemos muito sucesso." },
  { n: "Michelle Bastos", r: "Data Analyst | Business Intelligence", rel: "Mesma equipe · set. 2020", t: "Thiago e sua equipe construíram uma ferramenta de automatização do fluxo de envio de notas fiscais através do SharePoint. Ele demonstrou total domínio e expertise do assunto." },
  { n: "Marlene de Cicco Nascimento", r: "Secretária Executiva C-Level", rel: "Mesma equipe · set. 2020", t: "Trabalhamos juntos no projeto de implantação do SAP MM do Assaí e foi fantástico ver o comprometimento com a excelência que o Thiago possui." },
];
