import { gradientUrl, type GradientName } from "../lib/gradients";

// A Figma Gradient/<Page> component as a background: the mobile variant below 768px,
// the desktop variant above, both cover-fitted and centred, with the shared grain on top.
export default function GradientBackground({ name, className = "" }: { name: GradientName; className?: string }) {
  return (
    <div aria-hidden="true" className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <div className="absolute inset-0 bg-cover bg-center md:hidden" style={{ backgroundImage: gradientUrl(name, "mobile") }} />
      <div className="absolute inset-0 bg-cover bg-center hidden md:block" style={{ backgroundImage: gradientUrl(name, "desktop") }} />
      <div className="absolute inset-0" style={{ backgroundImage: "url(/gradients/grain.svg)", backgroundSize: "200px 200px" }} />
    </div>
  );
}
