import Image from "next/image";

export default function BrandHeader() {
  return (
    <header className="flex items-center px-6 pt-5 sm:px-10 sm:pt-7">
      <Image
        src="/slcef-logo.webp"
        width={1000}
        height={321}
        alt="San Luis Coastal Education Foundation"
        className="h-auto w-52 sm:w-60"
        loading="eager"
      />
    </header>
  );
}
