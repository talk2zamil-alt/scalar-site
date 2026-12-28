import Image from "next/image";

type Props = { src: string; alt: string; address?: string };

// A website picture inside a simple browser window.
export default function Browser({ src, alt, address }: Props) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <i />
        <i />
        <i />
        {address && <span>{address}</span>}
      </div>
      <Image src={src} width={1920} height={1200} alt={alt} />
    </div>
  );
}
