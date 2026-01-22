import Link from "next/link";
import { ModeToggle } from "./modeToggle";

export default function Navbar() {
  return (
    <nav className="max-w-full mx-auto bg-black/95 backdrop-blur-sm border-b border-gray-300 dark:border-gray-700 ">
      <div className="w-full relative flex items-center justify-between max-w-7xl mx-auto px-4 py-2">
        <Link href="/" className="text-3xl font-bold text-white">
        Love<span className="text-primary">4</span>Real
      </Link>

      <ModeToggle />
      </div>
      
    </nav>
  );
}