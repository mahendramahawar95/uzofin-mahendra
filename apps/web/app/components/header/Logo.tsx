import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center  text-lg font-bold no-underline transition-colors duration-300 text-primary"
    >
      <div className="image max-w-100">
        <Image
          src="/logo.svg"
          alt="Logo"
          width={40}
          height={40}
          className="h-full w-full"
        />
        <span className="text-xs text-[#A4A6AF] font-normal">
          Connect. Control. Comply
        </span>
      </div>
    </Link>
  );
}
