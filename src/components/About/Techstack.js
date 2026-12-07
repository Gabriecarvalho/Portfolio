import React from "react";
import { Row } from "react-bootstrap";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMysql,
  DiPython,
  DiGit,
  DiJava,
} from "react-icons/di";
import {
  SiDjango,
  SiMongodb,
  SiNextdotjs,
  SiOracle,
  SiPostgresql,
  SiSpring,
  SiVuedotjs,
} from "react-icons/si";
import IconWithTooltip from "./IconWithTooltip";

function Techstack() {
  const technologies = [
    { name: "Python", icon: <DiPython /> },
    { name: "Java", icon: <DiJava /> },
    { name: "Spring Boot", icon: <SiSpring /> },
    { name: "Django", icon: <SiDjango /> },
    { name: "Node.js", icon: <DiNodejs /> },
    { name: "JavaScript", icon: <DiJavascript1 /> },
    { name: "React", icon: <DiReact /> },
    { name: "Vue.js", icon: <SiVuedotjs /> },
    { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "MySQL", icon: <DiMysql /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "Oracle", icon: <SiOracle /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "Git", icon: <DiGit /> },
  ];

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {technologies.map(({ name, icon }) => (
        <IconWithTooltip key={name} name={name} icon={icon} />
      ))}
    </Row>
  );
}

export default Techstack;
