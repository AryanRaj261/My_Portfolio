import { PortfolioSections } from "./components/PortfolioSections";
import { MotionConfig } from "framer-motion";
import { PortfolioMotion } from "./components/PortfolioMotion";

export default function App() {
  return <MotionConfig reducedMotion="user"><PortfolioSections /><PortfolioMotion /></MotionConfig>;
}
