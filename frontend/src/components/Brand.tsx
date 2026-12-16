import { Check } from "lucide-react";
import { Link } from "react-router-dom";

export default function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-pine text-white">
        <Check size={18} strokeWidth={3} />
      </span>
      Tickoff
    </Link>
  );
}
