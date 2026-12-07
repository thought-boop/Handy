import SpokewiseGlyph from "./SpokewiseGlyph";

/**
 * The app's own icon in the sidebar and on the file-drop overlay. Kept under
 * its old name so callers don't change; it now draws the Spokewise funnel.
 */
const HandyHand = ({
  width,
  height,
}: {
  width?: number | string;
  height?: number | string;
  // The sidebar passes a className for its icons; the glyph ignores it.
  className?: string;
}) => (
  <SpokewiseGlyph
    width={width || 126}
    height={height || 126}
    className="text-text"
  />
);

export default HandyHand;
