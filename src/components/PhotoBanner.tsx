import Image from "next/image";

interface PhotoBannerProps {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export default function PhotoBanner({
  src,
  alt,
  title,
  subtitle,
}: PhotoBannerProps) {
  return (
    <section className="relative h-64 md:h-80 overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        quality={85}
      />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
          {title}
        </h3>
        <p className="text-white/80 text-sm md:text-base max-w-xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
