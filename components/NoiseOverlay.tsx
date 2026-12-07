export default function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[50] h-full w-full overflow-hidden opacity-[0.02] dark:opacity-[0.035]"
      style={{
        backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')",
      }}
    />
  );
}
