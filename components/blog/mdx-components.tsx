import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";

function isExternal(href: string) {
  return /^(https?:)?\/\//i.test(href) || href.startsWith("mailto:");
}

export const mdxComponents = {
  h2: (props: ComponentProps<"h2">) => (
    <h2 className="scroll-mt-24" {...props} />
  ),
  h3: (props: ComponentProps<"h3">) => (
    <h3 className="scroll-mt-24" {...props} />
  ),
  a: ({ href = "", ...props }: ComponentProps<"a">) => {
    if (isExternal(href)) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
      );
    }
    return <Link href={href} {...props} />;
  },
  img: ({ src, alt, title }: ComponentProps<"img">) => {
    if (!src || typeof src !== "string") return null;
    if (process.env.NODE_ENV !== "production" && !alt) {
      console.warn(`[blog] Imagen sin alt en MDX: ${src}`);
    }
    return (
      <Image
        src={src}
        alt={alt ?? ""}
        title={title}
        width={1200}
        height={630}
        unoptimized={src.endsWith(".svg")}
        sizes="(min-width: 768px) 768px, 100vw"
        className="h-auto w-full rounded"
      />
    );
  },
  table: (props: ComponentProps<"table">) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
};
