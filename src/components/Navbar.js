import React, { useEffect, useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { FaGithub } from "react-icons/fa";
import { BsMoonStarsFill, BsSunFill } from "react-icons/bs";
import {
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
  AiOutlineUser,
} from "react-icons/ai";
import { CgFileDocument } from "react-icons/cg";
import { useLanguage } from "../contexts/LanguageContext";

function NavBar({ theme, toggleTheme }) {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const labels = language === "pt"
    ? { home: "Início", about: "Sobre", projects: "Projetos", skills: "Competências", resume: "Currículo" }
    : { home: "Home", about: "About", projects: "Projects", skills: "Skills", resume: "Resume" };

  useEffect(() => {
    const scrollHandler = () => updateNavbar(window.scrollY >= 20);
    scrollHandler();
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="md"
      className={navColour ? "sticky" : "navbar"}
    >
      <Container>
        <Navbar.Brand className="d-flex">
          <span className="purple">Gabriel Carvalho</span>
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => {
            updateExpanded(expand ? false : "expanded");
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Item>
              <Nav.Link href="#inicio" onClick={() => updateExpanded(false)}>
                <AiOutlineHome style={{ marginBottom: "2px" }} /> {labels.home}
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link href="#sobre" onClick={() => updateExpanded(false)}>
                <AiOutlineUser style={{ marginBottom: "2px" }} /> {labels.about}
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link href="#projetos" onClick={() => updateExpanded(false)}>
                <AiOutlineFundProjectionScreen
                  style={{ marginBottom: "2px" }}
                />{" "}
                {labels.projects}
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link href="#competencias" onClick={() => updateExpanded(false)}>
                <AiOutlineUser style={{ marginBottom: "2px" }} /> {labels.skills}
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link href="#curriculo" onClick={() => updateExpanded(false)}>
                <CgFileDocument style={{ marginBottom: "2px" }} /> {labels.resume}
              </Nav.Link>
            </Nav.Item>

            <Nav.Item className="language-toggle">
              <Button
                variant="outline-light"
                onClick={toggleLanguage}
                aria-label={language === "pt" ? "Switch language to English" : "Mudar idioma para português"}
                aria-pressed={language === "en"}
              >
                {language === "pt" ? "EN" : "PT"}
              </Button>
            </Nav.Item>

            <Nav.Item className="theme-toggle">
              <Button
                variant="outline-light"
                onClick={toggleTheme}
                aria-label={theme === "dark"
                  ? "Ativar modo claro"
                  : "Ativar modo escuro"}
                aria-pressed={theme === "dark"}
              >
                {theme === "dark" ? <BsSunFill /> : <BsMoonStarsFill />}
              </Button>
            </Nav.Item>

            <Nav.Item className="fork-btn">
              <Button
                href="https://github.com/Gabriecarvalho"
                target="_blank"
                rel="noreferrer"
                className="fork-btn-inner"
                aria-label="Abrir GitHub de Gabriel Carvalho"
              >
                <FaGithub style={{ fontSize: "1.1em" }} />
              </Button>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
