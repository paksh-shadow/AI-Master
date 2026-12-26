export default function LogoMark({ size = 34 }) {
  return (
    <img
      src="/logo.svg"
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.24),
        display: "block",
        flexShrink: 0,
        border: "1px solid rgba(249, 115, 22, 0.25)",
      }}
    />
  );
}
