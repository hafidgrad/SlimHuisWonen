import Link from "next/link";
import Image from "next/image";

export default function RelatedContent({ items, basePath }) {
  // Generiek: een item met noindex verschijnt nergens in lijsten.
  const visibleItems = (items || []).filter((item) => !item?.noindex);

  if (visibleItems.length === 0) return null;

  return (
    <section className="relatedPosts">
      <h2>Verder lezen</h2>

      <div className="relatedGrid">
        {visibleItems.map((item) => (
          <Link
            key={item.slug}
            href={`/${item.basePath ?? basePath}/${item.slug}`}
            className="relatedCard"
          >
            <div className="imageWrap">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="300px"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div className="content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </Link>
        ))}

        {/* placeholders tot 3 */}
        {Array.from({ length: Math.max(0, 3 - visibleItems.length) }).map(
          (_, i) => (
            <div key={`empty-${i}`} className="relatedCard placeholder" />
          )
        )}
      </div>
    </section>
  );
}