import { useGetTeam } from "../hooks/useQueries";

export default function Team() {
  const { data: team = [] } = useGetTeam();

  return (
    <section id="team" className="bg-background py-24 md:py-32">
      <div className="container">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Para Advokat
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">
            Tim Kami
          </h2>
          <div className="mt-5 h-px w-16 bg-accent" />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            Advokat dan pengacara berpengalaman yang berkomitmen membela
            kepentingan hukum Anda dengan integritas dan dedikasi.
          </p>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {team.map((member) => (
            <li
              key={member.id.toString()}
              data-ocid={`team.item.${member.id.toString()}`}
              className="group rounded-sm border border-border bg-card p-6 transition-smooth hover:shadow-lg"
            >
              <div className="overflow-hidden rounded-sm">
                <img
                  src={member.photo}
                  alt={`Potret ${member.name}`}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-[0.15em] text-accent">
                {member.role}
              </p>
              <div className="mt-4 h-px w-10 bg-accent/50" />
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {member.bio}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
