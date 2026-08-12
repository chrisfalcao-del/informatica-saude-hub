/**
 * Atlas Clínico Editorial — a knowledge site for health informatics.
 * Visual rules: warm paper, ink navy, RNDS teal and copper annotations; editorial asymmetry;
 * Fraunces for thesis-like headings and DM Sans for readable academic interface copy.
 */
import { useMemo, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  CircleDot,
  ClipboardCheck,
  Database,
  ExternalLink,
  FileText,
  GitBranch,
  Layers3,
  Link2,
  LockKeyhole,
  Menu,
  Network,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";

const ASSETS = {
  hero: "/manus-storage/atlas-clinico-hero_f3da6240.jpg",
  mark: "/manus-storage/atlas-clinico-mark_6d224244.png",
  concepts: "/manus-storage/atlas-clinico-concepts_0baa406a.jpg",
  network: "/manus-storage/atlas-clinico-network_b32a6346.jpg",
};

type Source = {
  title: string;
  author: string;
  year: string;
  category: string;
  note: string;
  link?: string;
};

const questions = [
  {
    number: "01",
    label: "Registro",
    title: "O que é o Registro Eletrônico em Saúde?",
    icon: FileText,
    color: "teal",
    summary:
      "Uma representação digital, longitudinal e clinicamente significativa da trajetória de saúde de uma pessoa, construída para apoiar continuidade, coordenação e segurança do cuidado.",
    detail:
      "Mais do que digitalizar o papel, o RES reúne contexto, autoria, temporalidade, proveniência e acesso autorizado. Ele acompanha a pessoa entre contextos assistenciais e se apoia em modelos, terminologias e regras de governança.",
  },
  {
    number: "02",
    label: "Infraestrutura",
    title: "Qual é o papel da Tecnologia da Informação?",
    icon: Workflow,
    color: "copper",
    summary:
      "A TI torna possível capturar, armazenar, processar, comunicar e analisar dados — mas seu valor depende da integração com pessoas, processos, conhecimento e governança.",
    detail:
      "Em Informática em Saúde, tecnologia não é sinônimo de disciplina. Ela é infraestrutura sociotécnica para apoiar cuidado, pesquisa, vigilância, gestão, suporte à decisão, privacidade e equidade.",
  },
  {
    number: "03",
    label: "Fundamento",
    title: "Como dados, informação e conhecimento se diferenciam?",
    icon: Brain,
    color: "blue",
    summary:
      "Dado é registro; informação é dado contextualizado; conhecimento é uma relação, regra ou evidência validada que pode orientar compreensão e decisão.",
    detail:
      "A passagem não é automática. Depende de qualidade, contexto, proveniência, finalidade e competência interpretativa. Um valor clínico isolado é dado; sua interpretação situada produz informação.",
  },
  {
    number: "04",
    label: "Especialidades",
    title: "Quais especialidades dialogam com a prática médica?",
    icon: Stethoscope,
    color: "teal",
    summary:
      "Informática Clínica, Informática de Pesquisa Clínica e Informática em Saúde Pública formam um triângulo coerente para a atuação de uma médica e pesquisadora.",
    detail:
      "As três áreas conectam decisão individual, produção de evidência e perspectiva populacional — sem perder de vista qualidade, viés, segurança, ética e governança dos dados.",
  },
  {
    number: "05",
    label: "Linguagem",
    title: "Como diferenciar classificação, terminologia e interoperabilidade?",
    icon: Layers3,
    color: "copper",
    summary:
      "Vocabulário reúne termos; terminologia controla conceitos; nomenclatura nomeia; taxonomia hierarquiza; classificação agrega para uma finalidade; padronização cria regras; interoperabilidade permite trabalhar junto.",
    detail:
      "A distinção é essencial para não confundir uma lista de palavras com um sistema semântico, nem uma conexão técnica com uma troca de significado preservado.",
  },
  {
    number: "06",
    label: "Semântica",
    title: "Qual é a diferença entre terminologia e ontologia?",
    icon: GitBranch,
    color: "blue",
    summary:
      "A terminologia organiza conceitos e designações controladas; a ontologia formaliza entidades, propriedades, relações e restrições para apoiar integração e inferência computacional.",
    detail:
      "Uma taxonomia pode fazer parte de uma ontologia, mas uma hierarquia, sozinha, não representa toda a teoria formal de um domínio clínico.",
  },
  {
    number: "07",
    label: "Modelagem",
    title: "Como mapas mentais ajudam a Informática em Saúde?",
    icon: Network,
    color: "teal",
    summary:
      "Mapas mentais transformam conhecimento tácito em uma representação visual inicial para elicitar conceitos, processos, requisitos e relações.",
    detail:
      "Eles ajudam a preparar terminologias, modelos de informação e ontologias, mas não os substituem: são ponto de partida cognitivo, não um modelo computável acabado.",
  },
];

const sources: Source[] = [
  {
    title: "WHO SMART guidelines: optimising country-level use of guideline recommendations in the digital age",
    author: "Garrett Mehl · World Health Organization",
    year: "2021",
    category: "Saúde digital",
    note: "Diretrizes digitais, legíveis por máquina, adaptáveis e orientadas a decisões e dados.",
    link: "https://doi.org/10.1016/S2589-7500(21)00038-8",
  },
  {
    title: "Advances and Trends in Clinical Information Systems: From AI to Machine Learning Applications and Beyond",
    author: "Elizabeth M. Borycki, Hrishikesh S. Nair, Andre W. Kushniruk",
    year: "2026",
    category: "Sistemas clínicos",
    note: "Revisão de tendências em sistemas de informação clínica, IA, aprendizado de máquina e cuidado centrado na pessoa.",
    link: "https://doi.org/10.3233/SHTI260266",
  },
  {
    title: "Impact on process results of clinical decision support systems applied to medication use",
    author: "Reis et al.",
    year: "2017",
    category: "Apoio à decisão",
    note: "Overview de revisões sistemáticas sobre suporte à decisão clínica no processo de uso de medicamentos.",
    link: "https://doi.org/10.18549/PharmPract.2017.04.1036",
  },
  {
    title: "Standards in Medical Informatics",
    author: "W. Edward Hammond · James J. Cimino",
    year: "2001",
    category: "Padrões",
    note: "Base conceitual para padrões, consenso, codificação, mensagens e cooperação entre sistemas independentes.",
    link: "https://doi.org/10.1007/978-0-387-21721-5_6",
  },
  {
    title: "World Health Organization Family of International Classifications",
    author: "Richard Madden, Catherine Sykes, T. Bedirhan Ustun",
    year: "2007",
    category: "Terminologias",
    note: "Diferencia vocabulário de saúde, terminologia e classificação; apresenta a função estatística e comparativa das classificações.",
    link: "https://cdn.who.int/media/docs/default-source/classification/who-fic-network/who-fic-family-paper.pdf",
  },
  {
    title: "Política Nacional de Informação e Informática em Saúde",
    author: "Ministério da Saúde · Conselho Nacional de Saúde",
    year: "2016 / 2021",
    category: "Governança",
    note: "Diretrizes brasileiras para uso inovador da informação, RES, continuidade do cuidado, gestão, pesquisa e controle social.",
    link: "https://www.gov.br/conselho-nacional-de-saude/pt-br/assuntos/noticias/2021/julho/cns-aprova-politica-nacional-de-informacao-e-informatica-em-saude",
  },
  {
    title: "Decreto nº 12.560, de 23 de julho de 2025",
    author: "Presidência da República · Brasil",
    year: "2025",
    category: "RNDS",
    note: "Define a RNDS como plataforma de interoperabilidade do ecossistema de dados do SUS e estabelece padrões de informação.",
    link: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12560.htm",
  },
  {
    title: "Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais",
    author: "Presidência da República · Brasil",
    year: "2018",
    category: "LGPD",
    note: "Base jurídica para privacidade, dados sensíveis, finalidade, necessidade, segurança e direitos do titular.",
    link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
  },
  {
    title: "Prontuário eletrônico do paciente — livro de referência",
    author: "Arquivo bibliográfico anexado ao projeto",
    year: "2003",
    category: "RES",
    note: "Referência histórica para prontuário eletrônico, organização do registro e aplicações da informação clínica.",
  },
  {
    title: "openEHR — fundamentos e arquétipos",
    author: "E-book UFMG · material anexado ao projeto",
    year: "—",
    category: "openEHR",
    note: "Material de apoio para modelos clínicos, arquétipos e separação entre informação e conhecimento clínico.",
  },
  {
    title: "ISO 13606-1:2019 — Health informatics",
    author: "International Organization for Standardization",
    year: "2019",
    category: "Padrões",
    note: "Referência normativa anexada sobre arquitetura e comunicação de parte ou todo de um RES.",
  },
  {
    title: "An Introduction to ISBT 128",
    author: "ICCBBA · material técnico anexado",
    year: "—",
    category: "Padrões",
    note: "Exemplo de padrão internacional para identificação, codificação e rastreabilidade em saúde.",
  },
  {
    title: "Global strategy on digital health 2020–2025",
    author: "World Health Organization",
    year: "2021",
    category: "Saúde digital",
    note: "Estratégia global para transformação digital, governança, interoperabilidade e fortalecimento dos sistemas de saúde.",
    link: "https://www.who.int/publications/i/item/9789240020924",
  },
  {
    title: "LIVRO-PEP2003.pdf — documento compartilhado",
    author: "Arquivo bibliográfico do projeto",
    year: "2003",
    category: "RES",
    note: "Material de referência sobre prontuário eletrônico do paciente e organização da informação clínica.",
  },
  {
    title: "PADRES~1.PDF e PADRES~2.PDF — documentos compartilhados",
    author: "Arquivos bibliográficos do projeto",
    year: "—",
    category: "Padrões",
    note: "Materiais anexados para consulta sobre padrões de informação, comunicação e interoperabilidade em saúde.",
  },
  {
    title: "TERMIN~1.PDF — documento compartilhado",
    author: "Arquivo bibliográfico do projeto",
    year: "—",
    category: "Terminologias",
    note: "Material de apoio sobre terminologias, vocabulários, classificação e representação de conceitos em saúde.",
  },
  {
    title: "FRANKO~1.PDF — documento compartilhado",
    author: "Arquivo bibliográfico do projeto",
    year: "—",
    category: "Interoperabilidade",
    note: "Referência técnica para interoperabilidade e conformidade de padrões de dados em saúde.",
  },
  {
    title: "Health Information Technology Standards — documento compartilhado",
    author: "Material técnico anexado ao projeto",
    year: "—",
    category: "Padrões",
    note: "Introdução a padrões de tecnologia da informação em saúde e troca de dados clínicos.",
  },
  {
    title: "Estratégia de Saúde Digital para o Brasil",
    author: "Ministério da Saúde · Brasil",
    year: "2020–2028",
    category: "Saúde digital",
    note: "Documento estratégico brasileiro para transformação digital, serviços, dados e governança no SUS.",
  },
  {
    title: "Artigo científico sobre terminologias e classificações em ciências biomédicas",
    author: "Arquivo 1-s2.0-S1532046423001582-main.pdf",
    year: "2023",
    category: "Terminologias",
    note: "Artigo anexado para aprofundar vocabulários controlados, categorias semânticas e representação biomédica.",
  },
  {
    title: "Artigo científico de saúde coletiva anexado ao projeto",
    author: "Arquivo 1982-0194-ape-S0103-21002013000300016.pdf",
    year: "2013",
    category: "Saúde pública",
    note: "Referência adicional para compreender informação, organização do cuidado e perspectiva populacional.",
  },
  {
    title: "openEHR — material UFMG",
    author: "E-book openEHR-UFMG-v1.2.pdf",
    year: "—",
    category: "openEHR",
    note: "Arquétipos, modelos clínicos e separação entre conhecimento de domínio e estrutura de informação.",
  },
  {
    title: "Introdução ao ISBT 128 — versão em português",
    author: "ICCBBA · IN-028",
    year: "—",
    category: "Padrões",
    note: "Identificação, codificação e rastreabilidade aplicadas à cadeia transfusional e a produtos de saúde.",
  },
  {
    title: "Portaria nº 2.073/2011 — padrões de interoperabilidade",
    author: "Ministério da Saúde · Brasil",
    year: "2011",
    category: "Padrões",
    note: "Documento normativo compartilhado sobre padrões de informação e interoperabilidade no SUS.",
  },
  {
    title: "Passos para construção de arquétipo — método openEHR",
    author: "Material Grace · arquivo compartilhado",
    year: "—",
    category: "openEHR",
    note: "Guia de modelagem para transformar conceitos clínicos em arquétipos estruturados.",
  },
  {
    title: "Plano de implantação do padrão ISBT 128",
    author: "Material técnico anexado ao projeto",
    year: "—",
    category: "Padrões",
    note: "Planejamento de implantação, governança e adoção de padrão de identificação em saúde.",
  },
  {
    title: "ISO 13606-1:2019 — material compartilhado",
    author: "International Organization for Standardization",
    year: "2019",
    category: "Padrões",
    note: "Arquitetura e comunicação de parte ou todo de um Registro Eletrônico em Saúde.",
  },
  {
    title: "WHO Forum on Health Data, Systems and Innovation — report",
    author: "World Health Organization",
    year: "—",
    category: "Saúde digital",
    note: "Relatório anexado sobre sistemas de dados em saúde, inovação e fortalecimento de capacidade institucional.",
  },
  {
    title: "Flashcards de estudo — arquivo compartilhado",
    author: "flashcards.csv",
    year: "—",
    category: "Educação",
    note: "Material de revisão para consolidar conceitos e preparar discussões sobre Informática em Saúde.",
  },
];

const filters = ["Todas", "RES", "Padrões", "Interoperabilidade", "Terminologias", "Saúde digital", "LGPD", "Apoio à decisão"];

function SectionEyebrow({ children, number }: { children: ReactNode; number: string }) {
  return (
    <div className="section-eyebrow">
      <span className="eyebrow-number">{number}</span>
      <span>{children}</span>
    </div>
  );
}

function FlowNode({ icon: Icon, eyebrow, title, body, accent = "teal" }: { icon: LucideIcon; eyebrow: string; title: string; body: string; accent?: string }) {
  return (
    <article className={`flow-node flow-node-${accent}`}>
      <div className="flow-node-icon"><Icon size={19} strokeWidth={1.7} /></div>
      <div>
        <span className="flow-node-eyebrow">{eyebrow}</span>
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
    </article>
  );
}

function EditorialFigure({ src, alt, kind }: { src: string; alt: string; kind: "concepts" | "network" }) {
  void src;
  return (
    <div className={`editorial-fallback editorial-fallback-${kind}`} role="img" aria-label={alt}>
      <div className="fallback-orbit fallback-orbit-one" />
      <div className="fallback-orbit fallback-orbit-two" />
      <div className="fallback-line fallback-line-one" />
      <div className="fallback-line fallback-line-two" />
      <span className="fallback-node fallback-node-one" />
      <span className="fallback-node fallback-node-two" />
      <span className="fallback-node fallback-node-three" />
      <span className="fallback-caption">FIGURA DE ESTUDO · SISTEMA EM RELAÇÃO</span>
    </div>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Todas");
  const [search, setSearch] = useState("");

  const filteredSources = useMemo(() => {
    const term = search.trim().toLowerCase();
    return sources.filter((source) => {
      const matchesFilter = activeFilter === "Todas" || source.category === activeFilter;
      const haystack = `${source.title} ${source.author} ${source.note} ${source.category}`.toLowerCase();
      return matchesFilter && (!term || haystack.includes(term));
    });
  }, [activeFilter, search]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#inicio" onClick={closeMobile} aria-label="Informática em Saúde — início">
            <span className="brand-seal"><img src={ASSETS.mark} alt="" className="brand-mark" /></span>
            <span className="brand-copy"><strong>Informática</strong><small>em saúde</small></span>
          </a>
          <button className="mobile-menu-button" onClick={() => setMobileOpen((open) => !open)} aria-label="Abrir menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`site-nav ${mobileOpen ? "is-open" : ""}`} aria-label="Navegação principal">
            <a href="#mapa" onClick={closeMobile}>Mapa de ideias</a>
            <a href="#questoes" onClick={closeMobile}>As 7 questões</a>
            <a href="#biblioteca" onClick={closeMobile}>Biblioteca</a>
            <a className="nav-cta" href="#sobre" onClick={closeMobile}>Sobre o atlas <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main className="atlas-main">
        <div className="atlas-thread" aria-hidden="true" />
        <section id="inicio" className="hero-section">
          <div className="hero-image" style={{ backgroundImage: `url(${ASSETS.hero})` }} aria-hidden="true" />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="kicker"><span className="kicker-dot" /> Atlas de Informática em Saúde <span className="kicker-rule" /></div>
              <h1>Quando o dado encontra contexto, <em>ele começa a cuidar.</em></h1>
              <p className="hero-lead">Um guia visual para compreender registros, padrões, terminologias, interoperabilidade e decisões em saúde — com rigor acadêmico e linguagem para compartilhar.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#mapa">Explorar o mapa <ArrowRight size={17} /></a>
                <a className="text-link" href="#biblioteca">Ver referências <ArrowUpRight size={16} /></a>
              </div>
            </div>
            <div className="hero-aside">
              <div className="hero-aside-label">Dossiê de estudo <span>2026</span></div>
              <div className="hero-aside-line" />
              <div className="hero-aside-meta"><span>07</span><small>questões estruturantes</small></div>
              <div className="hero-aside-meta"><span>∞</span><small>conexões entre dado e cuidado</small></div>
            </div>
          </div>
          <div className="hero-bottom-note"><span>01 / ORIENTAÇÃO</span><span>Arraste para iniciar a leitura</span><ArrowDownRight size={16} /></div>
        </section>

        <section className="intro-section section-paper">
          <div className="container intro-grid">
            <div className="section-stamp">ESTUDO<br />INDEPENDENTE<br /><span>INFORMÁTICA · SAÚDE</span></div>
            <div className="intro-lead">
              <SectionEyebrow number="00">Uma disciplina de conexões</SectionEyebrow>
              <h2>O campo começa muito antes da tela.</h2>
              <p className="lead-paragraph">Informática em Saúde é a ciência de usar dados, informação e conhecimento para melhorar a saúde humana e a prestação de cuidados. Ela conecta tecnologia, pessoas, processos, linguagem clínica e decisão — sem reduzir o cuidado a um algoritmo.</p>
              <p>Este atlas transforma as perguntas do estudo em um percurso de leitura: primeiro, o que é registrado; depois, como o significado é estruturado; por fim, como diferentes sistemas e profissionais podem trabalhar juntos.</p>
            </div>
            <aside className="pull-quote"><Quote size={22} /><p>“O valor de um dado não está apenas em possuí-lo, mas em preservá-lo, interpretá-lo e colocá-lo no lugar certo da decisão.”</p><span>— Nota de orientação</span></aside>
          </div>
        </section>

        <section id="mapa" className="map-section section-ink">
          <div className="container">
            <div className="section-heading section-heading-light">
              <div><SectionEyebrow number="01">Mapa de ideias</SectionEyebrow><h2>Do registro ao cuidado,<br /><em>há uma arquitetura.</em></h2></div>
              <p>O caminho não é linear. Um RES organiza a trajetória clínica; a interoperabilidade permite que o significado viaje; a governança protege cada conexão.</p>
            </div>
            <div className="concept-map" aria-label="Mapa conceitual do dado ao cuidado">
              <div className="map-track map-track-top"><div className="map-step"><span>01</span><Database size={20} /><strong>Dados</strong><small>observação<br />e registro</small></div><div className="map-arrow"><ArrowRight size={20} /></div><div className="map-step map-step-active"><span>02</span><ClipboardCheck size={20} /><strong>RES</strong><small>trajetória<br />longitudinal</small></div><div className="map-arrow"><ArrowRight size={20} /></div><div className="map-step"><span>03</span><FileText size={20} /><strong>Informação</strong><small>contexto<br />e significado</small></div><div className="map-arrow"><ArrowRight size={20} /></div><div className="map-step"><span>04</span><Brain size={20} /><strong>Conhecimento</strong><small>relação<br />e evidência</small></div></div>
              <div className="map-branch"><div className="branch-connector" /><div className="branch-label"><LockKeyhole size={17} /> compartilhamento autorizado</div><div className="branch-connector branch-connector-short" /><div className="branch-card"><Network size={21} /><strong>Interoperabilidade</strong><small>trocar · interpretar · utilizar</small></div><div className="branch-arrow"><ArrowRight size={20} /></div><div className="care-card"><ShieldCheck size={23} /><div><strong>Cuidado coordenado</strong><small>seguro e contínuo</small></div></div></div>
              <div className="map-footnote"><span className="footnote-line" /> Governança, ética, LGPD e segurança <span className="footnote-line" /></div>
            </div>
          </div>
        </section>

        <section className="flow-section section-paper">
          <div className="container flow-layout">
            <div className="flow-intro"><SectionEyebrow number="02">O ciclo de sentido</SectionEyebrow><h2>Dados não são ainda conhecimento.</h2><p>Entre o que foi registrado e o que se decide, existem contexto, qualidade, proveniência, interpretação e responsabilidade.</p><div className="flow-legend"><span><i className="legend-dot teal" /> infraestrutura</span><span><i className="legend-dot copper" /> interpretação</span><span><i className="legend-dot blue" /> decisão</span></div></div>
            <div className="flow-image-card"><EditorialFigure src={ASSETS.concepts} alt="Ilustração abstrata da passagem de dados a decisão em saúde" kind="concepts" /><div className="image-caption"><span>FIG. 01</span><span>DIKW · cuidado informado</span></div></div>
          </div>
          <div className="container flow-grid">
            <FlowNode icon={Database} eyebrow="01 / DADO" title="Registro" body="Observação, medida, símbolo ou evento que ainda precisa de contexto." />
            <div className="flow-connector"><ArrowRight size={18} /></div>
            <FlowNode icon={FileText} eyebrow="02 / INFORMAÇÃO" title="Contexto" body="Dado organizado em relação a uma pessoa, tempo, unidade e finalidade." accent="copper" />
            <div className="flow-connector"><ArrowRight size={18} /></div>
            <FlowNode icon={Brain} eyebrow="03 / CONHECIMENTO" title="Relação" body="Padrão, evidência ou regra validada que permite compreender e orientar." accent="blue" />
            <div className="flow-connector"><ArrowRight size={18} /></div>
            <FlowNode icon={Stethoscope} eyebrow="04 / CUIDADO" title="Decisão" body="Julgamento situado, ético e centrado na pessoa — não uma saída automática." />
          </div>
        </section>

        <section id="questoes" className="questions-section section-mist">
          <div className="container">
            <div className="section-heading"><div><SectionEyebrow number="03">Sete perguntas</SectionEyebrow><h2>Um questionário como<br /><em>mapa de formação.</em></h2></div><p>Leia cada entrada como uma lente: o conceito isolado é importante, mas a relação entre eles é onde a Informática em Saúde ganha espessura.</p></div>
            <div className="question-grid">{questions.map((question) => { const Icon = question.icon; return <details className={`question-card question-${question.color}`} key={question.number}><summary><span className="question-number">{question.number}</span><span className="question-icon"><Icon size={20} /></span><span className="question-title"><small>{question.label}</small><strong>{question.title}</strong></span><ChevronDown className="question-chevron" size={19} /></summary><div className="question-body"><p>{question.summary}</p><p className="question-detail">{question.detail}</p></div></details>; })}</div>
          </div>
        </section>

        <section className="network-section section-paper">
          <div className="container network-layout"><div className="network-copy"><SectionEyebrow number="04">Onde o conhecimento circula</SectionEyebrow><h2>Interoperar é mais do que conectar.</h2><p>É permitir que sistemas, organizações e profissionais troquem, interpretem e utilizem dados sem que o significado se perca no caminho.</p><div className="network-points"><div><CheckCircle2 size={18} /><span><strong>Técnica</strong> sistemas conseguem se comunicar.</span></div><div><CheckCircle2 size={18} /><span><strong>Semântica</strong> o conceito continua significando o mesmo.</span></div><div><CheckCircle2 size={18} /><span><strong>Governança</strong> o uso é autorizado, rastreável e proporcional.</span></div></div></div><div className="network-visual"><EditorialFigure src={ASSETS.network} alt="Rede abstrata conectando serviços de saúde, laboratório, pesquisa e cuidado" kind="network" /><div className="network-caption"><span>FIG. 02</span><span>rede de cuidado · significado em trânsito</span></div></div></div>
        </section>

        <section id="biblioteca" className="library-section section-ink">
          <div className="container"><div className="section-heading section-heading-light library-heading"><div><SectionEyebrow number="05">Biblioteca essencial</SectionEyebrow><h2>Referências para<br /><em>seguir pesquisando.</em></h2></div><p>Uma curadoria inicial a partir dos arquivos compartilhados, normas brasileiras, OMS e artigos científicos. Pesquise por conceito ou navegue pelas categorias.</p></div>
            <div className="featured-shelf"><article className="featured-citation"><span className="source-category">Referência-chave · saúde digital</span><h3>SMART guidelines: quando uma recomendação precisa ser lida por pessoas e por sistemas.</h3><p>Diretrizes digitais, legíveis por máquina, adaptáveis e orientadas a decisões. Um exemplo de como conhecimento clínico pode ganhar estrutura sem perder contexto.</p><a className="source-link" href="https://doi.org/10.1016/S2589-7500(21)00038-8" target="_blank" rel="noreferrer">Ler a publicação <ExternalLink size={14} /></a></article><div className="shelf-list"><div><span>PADRÕES</span><strong>Standards in Medical Informatics</strong><small>Hammond · Cimino · 2001</small></div><div><span>RNDS</span><strong>Decreto nº 12.560/2025</strong><small>Brasil · interoperabilidade no SUS</small></div><div><span>DECISÃO</span><strong>Clinical decision support systems</strong><small>Reis et al. · 2017</small></div></div></div>
            <div className="library-tools"><label className="search-box"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar em títulos, autores ou temas…" aria-label="Buscar referências" /></label><div className="filter-row" role="list" aria-label="Filtros de referências">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter-chip active" : "filter-chip"} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div></div>
            <div className="source-grid">{filteredSources.map((source) => <article className="source-card" key={`${source.title}-${source.year}`}><div className="source-card-top"><span className="source-category">{source.category}</span><span className="source-year">{source.year}</span></div><h3>{source.title}</h3><p className="source-author">{source.author}</p><p className="source-note">{source.note}</p>{source.link ? <a className="source-link" href={source.link} target="_blank" rel="noreferrer">Abrir referência <ExternalLink size={14} /></a> : <span className="source-file"><BookOpen size={14} /> arquivo compartilhado</span>}</article>)}</div>
            {filteredSources.length === 0 && <div className="empty-library"><Search size={22} /><p>Nenhuma referência encontrada para esta busca.</p></div>}
            <div className="library-count"><span>{filteredSources.length} referências exibidas</span><span>Base em expansão · documentos do projeto e fontes institucionais</span></div>
          </div>
        </section>

        <section id="sobre" className="about-section section-paper"><div className="container about-grid"><div className="about-stamp"><img src={ASSETS.mark} alt="" /><span>ATLAS<br />DE ESTUDO</span></div><div><SectionEyebrow number="06">Sobre o atlas</SectionEyebrow><h2>Uma leitura clássica para um campo em transformação.</h2><p>Este site foi estruturado a partir do estudo independente em Informática em Saúde e das referências bibliográficas compartilhadas. Seu objetivo é funcionar como material de apoio para colegas: uma primeira camada de síntese, um mapa de conceitos e uma porta de entrada para a literatura.</p><p className="about-note"><Sparkles size={17} /> Conteúdo organizado para estudo, discussão e aprofundamento — não substitui a leitura das obras originais.</p></div></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><div className="footer-brand"><img src={ASSETS.mark} alt="" /><div><strong>Informática em Saúde</strong><small>Do dado ao cuidado coordenado</small></div></div><div className="footer-meta"><span>Atlas de estudo · 2026</span><a href="#inicio">Voltar ao início <ArrowUpRight size={14} /></a></div></div></footer>
    </div>
  );
}
