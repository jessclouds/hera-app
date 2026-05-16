type ArticleCardProps = {
  title: string;
  description: string;
  href: string;
};

export function ArticleCard({ title, description, href }: ArticleCardProps) {
  return (
    <a className="article-card reveal" href={href} target="_blank" rel="noreferrer">
      <span>{title}</span>
      <h3>{description}</h3>
      <strong>Read recognition</strong>
    </a>
  );
}
