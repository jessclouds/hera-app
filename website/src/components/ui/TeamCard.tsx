import { useState } from "react";
import { assetPath } from "../../utils/assets";

type TeamCardProps = {
  affiliation: string;
  faculty: string;
  name: string;
  photoPosition?: string;
  photo: string;
  role: string;
};

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TeamCard({ affiliation, faculty, name, photo, photoPosition = "center", role }: TeamCardProps) {
  const [hasPhoto, setHasPhoto] = useState(true);

  return (
    <article className="team-card reveal">
      <div className="team-photo">
        {hasPhoto ? (
          <img
            src={assetPath(photo)}
            alt={`${name}, ${affiliation}`}
            style={{ objectPosition: photoPosition }}
            onError={() => setHasPhoto(false)}
          />
        ) : (
          <span>{initials(name)}</span>
        )}
      </div>
      <div className="team-card-copy">
        <h3>{name}</h3>
        <span className="team-affiliation-badge">{affiliation}</span>
        <small>{role}</small>
      </div>
    </article>
  );
}
