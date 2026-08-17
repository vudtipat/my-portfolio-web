import Starfield from "./Starfield";
import Orbs from "./Orbs";
import CursorGlow from "./CursorGlow";
import GrainOverlay from "./GrainOverlay";

/** Groups every fixed, full-viewport decorative layer in paint order. */
export default function BackgroundEffects() {
  return (
    <>
      <Starfield />
      <Orbs />
      <CursorGlow />
      <GrainOverlay />
    </>
  );
}
