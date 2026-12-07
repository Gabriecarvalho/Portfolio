import React from "react";
import { Row } from "react-bootstrap";
import {
  SiAmazonaws,
  SiDocker,
  SiGithubactions,
  SiGrafana,
  SiK6,
  SiPowerbi,
} from "react-icons/si";
import IconWithTooltip from "./IconWithTooltip";

function Toolstack() {
  const tools = [
    { name: "AWS", icon: <SiAmazonaws /> },
    { name: "Docker", icon: <SiDocker /> },
    { name: "GitHub Actions", icon: <SiGithubactions /> },
    { name: "Grafana", icon: <SiGrafana /> },
    { name: "k6", icon: <SiK6 /> },
    { name: "Power BI", icon: <SiPowerbi /> },
  ];

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {tools.map(({ name, icon }) => (
        <IconWithTooltip key={name} name={name} icon={icon} />
      ))}
    </Row>
  );
}

export default Toolstack;
