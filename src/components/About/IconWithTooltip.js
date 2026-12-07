import React from "react";
import { Col, OverlayTrigger, Tooltip } from "react-bootstrap";

function IconWithTooltip({ name, icon }) {
  const tooltipId = `technology-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <OverlayTrigger
      placement="top"
      trigger={["hover", "focus"]}
      overlay={<Tooltip id={tooltipId}>{name}</Tooltip>}
    >
      <Col xs={4} md={2} className="tech-icons" tabIndex={0} aria-label={name}>
        {icon}
      </Col>
    </OverlayTrigger>
  );
}

export default IconWithTooltip;
