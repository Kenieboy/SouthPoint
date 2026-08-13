import { team } from "../data";

export default function Team() {
  return (
    <section id="team" className="team">
      <div className="container">
        <h2>Meet the Team</h2>
        <div className="grid team-grid">
          {team.map((m) => (
            <div className="team-card" key={m.name}>
              <div className="avatar" style={{ background: m.color }}>
                {m.initial}
              </div>
              <h3>{m.name}</h3>
              <span className="role">{m.role}</span>
              <p>{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
