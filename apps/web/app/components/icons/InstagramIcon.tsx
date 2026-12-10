import Image from "next/image";
import * as React from "react";

export function InstagramIcon() {
  return (
    <div className="flex p-2 min-h-11 min-w-11 items-center justify-center rounded-full border border-transparent bg-[linear-gradient(40.65deg,rgba(112,88,238,0.16)_-6.43%,rgba(201,77,181,0.16)_37.74%,rgba(216,165,87,0.16)_76.91%)] bg-clip-padding relative before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-[linear-gradient(40.65deg,rgba(112,88,238,0.24)_-6.43%,rgba(201,77,181,0.24)_37.74%,rgba(216,165,87,0.24)_76.91%)]">
      <Image
        src="/instagram.svg"
        alt="Facebook"
        height={20}
        width={20}
        className="h-5 w-5 object-contain"
      />
    </div>
  );
}
