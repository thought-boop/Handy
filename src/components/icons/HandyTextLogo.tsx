import { APP_NAME } from "@/lib/brand";

/**
 * The Spokewise wordmark. Kept under its old file and component name so the
 * places that draw it don't change; Handy's drawn wordmark was replaced here.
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
      viewBox="0 0 930 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={APP_NAME}
    >
      <text
        x="465"
        y="175"
        textAnchor="middle"
        className="logo-primary"
        style={{ fontFamily: "var(--font-display)" }}
        fontSize="170"
        fontWeight="700"
        letterSpacing="-4"
      >
        {APP_NAME}
      </text>
    </svg>
  );
};

export default HandyTextLogo;
