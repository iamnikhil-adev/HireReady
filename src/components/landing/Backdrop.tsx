import Iridescence from "@/components/bits/Iridescence";

/** React Bits Iridescence, held back to a pale wash so type stays the loudest thing on the page. */
export default function Backdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true" style={{ opacity: 0.38 }}>
      <Iridescence color={[0.62, 0.68, 1]} speed={0.5} amplitude={0.12} mouseReact={false} />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
