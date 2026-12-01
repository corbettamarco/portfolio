import { Box, Heading, Wrap } from "@chakra-ui/react";
import { projectsList } from "./projectsList";
import { ProjectCardRgb } from "./projectCard/ProjectCardRgb";

export const Projects = () => {
  return (
    <Box
      zIndex={"2"}
      w="100%"
      bgColor={"#1A191D"}
      h="fit-content"
      id="projects"
      py={{ base: "3rem", md: "5rem" }}
    >
      <Box>
        <Heading
          fontSize={["2.5rem", "2.5rem", "3rem", "4rem", "4rem", "4rem"]}
          px={{ base: "4vw", md: "6vw" }}
        >
          Projects
        </Heading>
        <Wrap
          justify={"center"}
          spacing={{ base: "1.5rem", md: "2rem" }}
          mt="2rem"
          px={{ base: "3vw", md: "1.5rem" }}
          py="1rem"
          style={{ overflowX: "clip" }}
        >
          {projectsList.map((project: any, index: number) => {
            return <ProjectCardRgb key={index} project={project} />;
          })}
        </Wrap>
      </Box>
    </Box>
  );
};
