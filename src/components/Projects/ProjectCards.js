import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { useLanguage } from "../../contexts/LanguageContext";

function ProjectCards(props) {
  const { language } = useLanguage();

  return (
    <Card className="project-card-view">
      {props.imgPath && (
        <Card.Img
          variant="top"
          src={props.imgPath}
          alt={language === "pt" ? `Imagem do projeto ${props.title}` : `Image for ${props.title}`}
        />
      )}
      <Card.Body>
        <Card.Title>{props.title}</Card.Title>
        <Card.Text style={{ textAlign: "justify" }}>
          {props.description}
        </Card.Text>
        <div
          className="project-technologies"
          aria-label={language === "pt" ? "Tecnologias utilizadas" : "Technologies used"}
        >
          {props.technologies.map((technology) => (
            <span className="project-technology" key={technology}>{technology}</span>
          ))}
        </div>
        <Button variant="primary" href={props.ghLink} target="_blank" rel="noreferrer">
          <BsGithub /> &nbsp;
          {props.linkLabel || "Ver detalhes"}
        </Button>
        {!props.isBlog && props.demoLink && (
          <Button
            variant="primary"
            href={props.demoLink}
            target="_blank"
            rel="noreferrer"
            style={{ marginLeft: "10px" }}
          >
            <CgWebsite /> &nbsp;
            {language === "pt" ? "Demonstração" : "Demo"}
          </Button>
        )}
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
