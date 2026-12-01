import React from "react";
import TypewriterComponent from "typewriter-effect";

export const CustomTypeWriter = () => {
  return (
    <TypewriterComponent
      options={{
        strings: ["Fullstack Developer", "Based in Milan", "In ❤️ with ReactJS"],
        autoStart: true,
        loop: true,
        // Skip the library's injected CSS so the cursor stays static instead of blinking
        skipAddStyles: true,
      }}
    />
  );
};
