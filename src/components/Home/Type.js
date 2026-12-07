import React from "react";
import Typewriter from "typewriter-effect";
import { useLanguage } from "../../contexts/LanguageContext";

function Type() {
  const { language } = useLanguage();

  return (
    <Typewriter
      key={language}
      options={{
        strings: language === "pt"
          ? [
            "IA aplicada, RAG e agentes inteligentes",
            "Arquitetura de dados e bancos vetoriais",
            "Automação e pipelines de ETL",
          ]
          : [
            "Applied AI, RAG and intelligent agents",
            "Data architecture and vector databases",
            "Automation and ETL pipelines",
          ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
