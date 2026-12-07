import { APP_NAME } from "@/lib/brand";
import SpokewiseMark from "./SpokewiseMark";

/**
 * The Spokewise logo: the SDG funnel mark beside the name. Kept under its old
 * file and component name so the places that draw it don't change.
 */
const HandyTextLogo = ({
  width,
  height,
  className,
}: {
  width?: number;
  height?: number;
  className?: string;
}) => {
  return (
    <svg
      width={width}
      height={height}
      className={className}
      viewBox="0 0 530 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={APP_NAME}
    >
      <SpokewiseMark width={186} height={96} />
      <text
        x="198"
        y="70"
        className="fill-text"
        style={{ fontFamily: "var(--font-display)" }}
        fontSize="62"
        fontWeight="700"
        letterSpacing="-1"
      >
        {APP_NAME}
      </text>
    </svg>
  );
};

export default HandyTextLogo;
