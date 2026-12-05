type VacationCardProps = {
  img: string;
  imgAlt: string;
  eyebrow: string;
  title: string;
  pricing: string;
  url: string;
};

export function Cards({
  img,
  imgAlt,
  eyebrow,
  title,
  pricing,
  url,
}: VacationCardProps) {
  return (
    <div>
      <img className="rounded-lg" src={img} alt={imgAlt} />
      <div className="mt-4">
        <div className="text-xs font-bold text-sky-500">{eyebrow}</div>
        <div className="mt-1 font-bold text-gray-700">
          <a href={url} className="hover:underline">
            {title}
          </a>
        </div>
        <div className="mt-2 text-sm text-gray-600">{pricing}</div>
      </div>
    </div>
  );
}
