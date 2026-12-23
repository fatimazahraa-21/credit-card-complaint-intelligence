import Image from "next/image";

export type PortfolioPhotoData = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  position?: string;
};

export function PortfolioPhoto({ photo, className = "" }: { photo: PortfolioPhotoData; className?: string }) {
  return (
    <figure className={`portfolio-photo ${className}`}>
      <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`View full image: ${photo.caption}`}>
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 470px) 90vw, (max-width: 900px) 45vw, 440px" style={{ objectPosition: photo.position || "center" }} />
      </a>
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}
