import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import projeto3 from "../../Assets/Projects/projeto_3.png";
import projeto1 from "../../Assets/Projects/projeto_1.png";
import projeto2 from "../../Assets/Projects/projeto_2.png";
import projeto4 from "../../Assets/Projects/projeto_4.png";
import { useLanguage } from "../../contexts/LanguageContext";

const projects = [
  {
    title: { pt: "IAzimute — Busca semântica com RAG", en: "IAzimute — Semantic search with RAG" },
    description: {
      pt: "Aplicação de busca e classificação de documentos técnicos com RAG local, Ollama/Llama 3.1 e reranking. Inclui controle de acesso por setor, metadados e recursos de auditoria e privacidade.",
      en: "Application for searching and classifying technical documents using local RAG, Ollama/Llama 3.1, and reranking. Includes department-based access control, metadata, auditing, and privacy features.",
    },
    technologies: ["Python", "Django", "RAG", "Ollama", "PostgreSQL/pgvector"],
    link: "https://github.com/SQLutionsFATEC/API-6-Semestre",
  },
  {
    title: { pt: "Plataforma de Mobilidade Urbana", en: "Urban Mobility Platform" },
    description: {
      pt: "Painel de mobilidade com dados de radares e indicadores de trânsito, segurança e infraestrutura para apoiar a tomada de decisão em São José dos Campos. Contribuí com cálculos de índices e rotinas de ETL.",
      en: "Mobility dashboard using speed-camera data and traffic, safety, and infrastructure indicators to support decision-making in São José dos Campos. I contributed index calculations and ETL routines.",
    },
    technologies: ["Java", "Spring Boot", "Vue.js", "Python", "Pandas", "PostgreSQL"],
    link: "https://github.com/SQLutions-FATEC/API-4-Semestre",
  },
  {
    title: { pt: "Quantum — Gestão de projetos com IA", en: "Quantum — AI-powered project management" },
    description: {
      pt: "Plataforma para organizar projetos e equipes, acompanhar tarefas, prazos e orçamento, com integração a LLM para apoiar consultas sobre os projetos.",
      en: "Platform for organizing projects and teams and tracking tasks, deadlines, and budgets, with LLM integration to help answer questions about projects.",
    },
    technologies: ["TypeScript", "APIs REST", "IA", "Gestão de projetos"],
    link: "https://github.com/CODEPLAY-Fatec/API-ADS-4-Sem-Fatec",
    image: projeto4,
  },
  {
    title: { pt: "Synthesi — Data Warehouse", en: "Synthesi — Data Warehouse" },
    description: {
      pt: "Plataforma analítica para consolidar dados operacionais de projetos, compras, materiais, estoque e fornecedores em uma visão que apoia decisões gerenciais.",
      en: "Analytics platform that consolidates project, purchasing, materials, inventory, and supplier data into a unified view for management decisions.",
    },
    technologies: ["Python", "Django", "MySQL", "Data Warehouse", "React"],
    link: "https://github.com/SQLutionsFATEC/API-5-Semestre",
  },
  {
    title: { pt: "SQL Chatbot — Perguntas em linguagem natural", en: "SQL Chatbot — Natural language queries" },
    description: {
      pt: "Chatbot que interpreta perguntas em linguagem natural, gera consultas para um banco MySQL e retorna os dados ao usuário. Utiliza LLMs executadas localmente.",
      en: "Chatbot that interprets natural-language questions, generates queries for a MySQL database, and returns the results. Uses locally run LLMs.",
    },
    technologies: ["Java", "MySQL", "LangChain4j", "Ollama", "LLMs"],
    link: "https://github.com/Butterfly-Fatec/api-2",
    image: projeto2,
  },
  {
    title: { pt: "Dashboard de Feedback e Clima", en: "Team Feedback and Culture Dashboard" },
    description: {
      pt: "Sistema para apoiar avaliações e autoavaliações de equipes, com gestão de usuários e times, autenticação JWT e acompanhamento de feedbacks.",
      en: "Platform for team reviews and self-assessments, with user and team management, JWT authentication, and feedback tracking.",
    },
    technologies: ["TypeScript", "React", "Node.js", "MySQL", "JWT"],
    link: "https://github.com/CODEPLAY-Fatec/API-ADS-3-Sem-Fatec",
    image: projeto3,
  },
  {
    title: { pt: "Agile Learn — Aprendizado de Scrum", en: "Agile Learn — Scrum learning platform" },
    description: {
      pt: "Plataforma web educativa sobre Scrum, com conteúdo organizado por módulos e questionários para avaliar o aprendizado.",
      en: "Educational web platform about Scrum, with modular learning content and quizzes to assess understanding.",
    },
    technologies: ["Python", "Flask", "HTML", "CSS", "MySQL"],
    link: "https://github.com/Butterfly-Fatec/api-1",
    image: projeto1,
  },
];

function Projects() {
  const { language } = useLanguage();

  return (
    <Container fluid className="project-section" id="projetos">
      <Particle />
      <Container>
        <h1 className="project-heading">
          {language === "pt"
            ? <>Projetos em <strong className="purple">destaque</strong></>
            : <>Featured <strong className="purple">projects</strong></>}
        </h1>
        <p style={{ color: "white" }}>
          {language === "pt"
            ? "Soluções que desenvolvi em IA aplicada, dados, automação e sistemas web."
            : "Solutions I’ve built in applied AI, data, automation, and web systems."}
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {projects.map((project) => (
            <Col key={project.title.pt} md={4} className="project-card">
              <ProjectCard
                imgPath={project.image}
                isBlog={false}
                title={project.title[language]}
                description={project.description[language]}
                technologies={project.technologies}
                ghLink={project.link}
                linkLabel="GitHub"
              />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
