import { createBlaster } from "../games/blaster";
import { createFirewall } from "../games/firewall";
import { createFullStack } from "../games/fullstack";
import { createSnake } from "../games/snake";

// body is the colour of the cabinet.
export const machines = [
  {
    id: "snake", name: "Byte Snake", body: "#ffd04f",
    create: createSnake,
    goal: "Eat the apples, avoid the walls and your own tail.",
    keys: "Arrow keys or WASD to turn",
  },
  {
    id: "blaster", name: "Bug Blaster", body: "#ec4b4b",
    create: createBlaster,
    goal: "Squash every bug before it reaches production.",
    keys: "Left and right to move, Space to fire",
  },
  {
    id: "firewall", name: "Firewall", body: "#ff9040",
    create: createFirewall,
    goal: "Break through the wall. Don't drop the packet.",
    keys: "Left and right to move, Space to launch",
  },
  {
    id: "fullstack", name: "Full Stack", body: "#35c07a",
    create: createFullStack,
    goal: "Pack the blocks. Every full row ships.",
    keys: "Left and right to move, Up to turn, Space to drop",
  },
];
