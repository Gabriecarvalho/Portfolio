import React from "react";
import Card from "react-bootstrap/Card";
import { useLanguage } from "../../contexts/LanguageContext";

function AboutCard() {
  const { language } = useLanguage();

  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          {language === "pt" ? (
            <div className="about-biography">
              <p>
                Sou <span className="purple">Gabriel Carvalho Silva</span>, tenho 22 anos e sou de São José dos Campos, SP.
                Curso Banco de Dados na FATEC e direciono meus estudos para Inteligência Artificial aplicada, arquitetura de dados e automação.
              </p>
              <p>
                Meu foco está em LLMs, agentes de IA e RAG, explorando a integração de modelos de linguagem com sistemas backend e bancos relacionais, não relacionais e vetoriais.
                Também estudo SQL avançado e pipelines de ETL.
              </p>
              <p>
                Sou curioso e gosto de aprender. Movido por desafios, participei de maratonas de programação para exercitar a lógica e buscar novas formas de resolver problemas.
                Fora da tecnologia, gosto de estar ao ar livre, especialmente em cachoeiras e trilhas. Essas experiências me ajudam a enxergar diferentes perspectivas e influenciam meu jeito de trabalhar: considerar o cenário completo, avaliar alternativas e buscar a melhor solução com calma.
              </p>
            </div>
          ) : (
            <div className="about-biography">
              <p>
                I’m <span className="purple">Gabriel Carvalho Silva</span>, 22 years old, from São José dos Campos, Brazil.
                I’m studying Database Technology at FATEC, focusing on applied AI, data architecture, and automation.
              </p>
              <p>
                My focus is on LLMs, AI agents, and RAG, exploring how to integrate language models with backend systems and relational, non-relational, and vector databases.
                I’m also developing my skills in advanced SQL and ETL pipelines.
              </p>
              <p>
                I’m curious and always eager to learn. I’m motivated by challenges and have taken part in programming marathons to sharpen my logical thinking and explore new ways to solve problems.
                Outside technology, I enjoy spending time outdoors, especially at waterfalls and on trails. These experiences help me see different perspectives and shape how I approach problems: considering the bigger picture, weighing alternatives, and calmly looking for the best solution.
              </p>
            </div>
          )}
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
