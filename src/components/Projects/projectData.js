// Single source for the project list on the home page and on /projects.
export const PROJECTS = [
  {
    title: "QMunicate Website",
    description:
      "Website for the deep-tech startup QMunicate: a responsive React landing page with an interactive fly-through of a quantum optics cavity.",
    tags: ["React", "Vite", "JavaScript", "CSS"],
    link: "/projects/qmunicate",
    latest: true,
  },
  {
    title: "Personal Portfolio Website",
    description:
      "This website: self-hosted on a Raspberry Pi, served by NGINX and published through a Cloudflare Tunnel – no port forwarding, no public IP.",
    tags: ["React", "NGINX", "Raspberry Pi", "Cloudflare"],
    link: "/projects/portfolio",
  },
  {
    title: "Cryptic Quiz Challenge",
    description:
      "A puzzle challenge for friends combining decoding, Enigma-inspired codebreaking, steganography and quantum optics basics.",
    tags: ["React", "JavaScript", "Python", "Steganography"],
    link: "/projects/quiz",
  },
];
