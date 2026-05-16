import { siteContent } from "../../content/siteContent";
import { TeamCard } from "../ui/TeamCard";

export function TeamGrid() {
  return (
    <div className="shell team-grid">
      {siteContent.team.members.map((member) => (
        <TeamCard key={member.name} {...member} />
      ))}
    </div>
  );
}
