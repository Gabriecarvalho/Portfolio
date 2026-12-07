import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineMail,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { useLanguage } from "../../contexts/LanguageContext";

function Home2() {
  const { language } = useLanguage();

  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              {language === "pt"
                ? <>SOBRE <span className="purple"> MIM </span></>
                : <>ABOUT <span className="purple"> ME </span></>}
            </h1>
            <p className="home-about-body">
              {language === "pt" ? (
                <>
                  Desenvolvedor com foco em <b className="purple">Inteligência Artificial aplicada, arquitetura de dados e automação</b>.
                  Construo soluções com LLMs, agentes de IA e arquiteturas RAG, conectando modelos de linguagem a sistemas backend e bancos de dados.
                  <br />
                  <br />
                  Estudante de Banco de Dados na <b className="purple">FATEC São José dos Campos</b>, com experiência em SQL, ETL, LLMs e automação com IA.
                </>
              ) : (
                <>
                  Developer focused on <b className="purple">applied AI, data architecture, and automation</b>.
                  I build solutions with LLMs, AI agents, and RAG architectures, connecting language models to backend systems and databases.
                  <br />
                  <br />
                  Database student at <b className="purple">FATEC São José dos Campos</b>, with experience in SQL, ETL, LLMs, and AI-powered automation.
                </>
              )}
              <br />
              <span className="home-location">
                {language === "pt" ? "São José dos Campos, São Paulo" : "São José dos Campos, São Paulo, Brazil"}
              </span>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>{language === "pt" ? "ENCONTRE-ME EM" : "FIND ME ON"}</h1>
            <p>
              {language === "pt" ? (
                <>Sinta-se à vontade para <span className="purple">conectar-se</span> comigo</>
              ) : (
                <>Feel free to <span className="purple">connect</span> with me</>
              )}
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Gabriecarvalho"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/gabriel-carvalho-87569336a/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="mailto:gabrielcarvalho8@hotmail.com.br"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  aria-label={language === "pt" ? "Enviar e-mail para Gabriel" : "Email Gabriel"}
                >
                  <AiOutlineMail />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
