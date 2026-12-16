import Aurora from "@/components/bits/Aurora";
import Threads from "@/components/bits/Threads";
import Iridescence from "@/components/bits/Iridescence";
import { useTheme } from "@/themes/ThemeProvider";

/** One React Bits shader per sample, tuned to that sample's palette. */
export default function Backdrop() {
  const { theme } = useTheme();
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true" style={{ opacity: theme.id === "nocturne" ? 0.5 : theme.id === "porcelain" ? 0.38 : 1 }}>
      {theme.id === "nocturne" && <Aurora key="a" colorStops={["#5b2fa8", "#b48cf0", "#2a1650"]} amplitude={1.1} blend={0.6} speed={0.6} />}
      {theme.id === "tidewater" && <Threads key="t" color="#6fd8c0" accentColor="#ff7a5c" amplitude={1.2} distance={0.1} enableMouseInteraction />}
      {theme.id === "porcelain" && <Iridescence key="i" color={[0.62, 0.68, 1]} speed={0.5} amplitude={0.12} mouseReact={false} />}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
