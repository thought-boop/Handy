import SpokewiseGlyph from "./SpokewiseGlyph";

/**
 * The onboarding mascot spot. Kept under its old name so `Mascot` doesn't
 * change; it now draws the Spokewise funnel in the brand gradient.
 */
const HandyMascot = ({ className = "" }: { className?: string }) => (
  <SpokewiseGlyph className={className} tone="brand" />
);

export default HandyMascot;
