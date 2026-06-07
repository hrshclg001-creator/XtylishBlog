import React from "react";
import LogoImg from "../assets/LogoImg.png"

function Logo({ width = "100px" }) {
  return (
    <div>
      <img
        src={LogoImg}
        alt="Logo"
        width={width}

      />
    </div>
  );
}

export default Logo;
