import { PortfolioSections } from "./components/PortfolioSections";
import { MotionConfig } from "framer-motion";
import { PortfolioMotion } from "./components/PortfolioMotion";
import { CursorGlow } from "./components/CursorGlow";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CursorGlow />
      <PortfolioSections />
      <PortfolioMotion />
    </MotionConfig>
  );
}
