interface ProductCardProps {
  title:   string;
  price:   string;
  image:   string;
  bgColor: string;
  href?:   string;
  mention?: string;
}

export function ProductCard({ title, price, image, bgColor, href, mention }: ProductCardProps) {
  const isEmoji = image.length <= 4;

  const card = (
    <div className="
      bg-white rounded-[20px] p-5 flex flex-col gap-3
      w-44 cursor-pointer relative
      shadow-[0_4px_6px_rgba(28,10,0,.08),0_2px_4px_rgba(28,10,0,.05)]
      transition-all duration-[250ms] ease-[cubic-bezier(.34,1.56,.64,1)]
      hover:-translate-y-1.5
      hover:shadow-[0_10px_20px_rgba(28,10,0,.10),0_4px_8px_rgba(28,10,0,.04)]
    ">
      {mention && (
        <span className="absolute top-3 right-3 bg-terra-100 text-terra-700 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full">
          ★
        </span>
      )}
      <div
        className="w-full aspect-square rounded-full grid place-items-center overflow-hidden"
        style={{ background: bgColor }}
      >
        {isEmoji ? (
          <span className="text-5xl select-none">{image}</span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={title} className="w-full h-full object-cover" />
        )}
      </div>
      <h3 className="font-extrabold text-sm leading-tight text-mocha-900">{title}</h3>
      <p className="font-bold text-sm text-terra-500">{price}</p>
    </div>
  );

  if (href) {
    return <a href={href} className="block no-underline">{card}</a>;
  }

  return card;
}
