import { createBlaster } from "../games/blaster";
import { createFirewall } from "../games/firewall";
import { createFullStack } from "../games/fullstack";
import { createSnake } from "../games/snake";

// body and trim colour the cabinet; ink is the lettering on the body.
export const games = [
  {
    id: "snake", name: "Byte Snake", body: "#f7bd33", trim: "#e8452f", ink: "#24122e",
    create: createSnake,
    goal: "Eat the apples, avoid the walls and your own tail.",
    keys: "Arrow keys or WASD to turn",
  },
  {
    id: "blaster", name: "Bug Blaster", body: "#e8452f", trim: "#f7bd33", ink: "#ffeccb",
    create: createBlaster,
    goal: "Squash every bug before it reaches production.",
    keys: "Left and right to move, Space to fire",
  },
  {
    id: "firewall", name: "Firewall", body: "#f5832f", trim: "#ffeccb", ink: "#24122e",
    create: createFirewall,
    goal: "Break through the wall. Don't drop the packet.",
    keys: "Left and right to move, Space to launch",
  },
  {
    id: "fullstack", name: "Full Stack", body: "#ffeccb", trim: "#35b5a6", ink: "#24122e",
    create: createFullStack,
    goal: "Pack the blocks. Every full row ships.",
    keys: "Left and right to move, Up to turn, Space to drop",
  },
];

export const rooms = [
  { id: "about", name: "Player One", label: "About me", body: "#0d5c5a", trim: "#ffeccb", ink: "#ffeccb" },
  { id: "projects", name: "Level Select", label: "Projects", body: "#e8452f", trim: "#ffeccb", ink: "#ffeccb" },
  { id: "skills", name: "Power-Ups", label: "Skills", body: "#4a2459", trim: "#f5832f", ink: "#ffeccb" },
  { id: "contact", name: "Continue?", label: "Contact", body: "#ffeccb", trim: "#e8452f", ink: "#24122e" },
];

export const machines = [...games, ...rooms];
