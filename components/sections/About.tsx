import Image from "next/image";
import { profile } from "@/data/profile";

export default function About() {
  const left = profile.info.slice(0, 4);
  const right = profile.info.slice(4);

  return (
    <section id="about" className="section">
      <div className="container section-title mx-auto">
        <h2>Acerca de mí</h2>
        <p>
          Líder Técnico y Desarrollador Full Stack — ayudo a equipos de
          desarrollo a entregar código limpio y eficiente. Gran Santiago, Chile.
        </p>
      </div>

      <div className="container mx-auto grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <Image
            src={profile.profileImage}
            alt={profile.name}
            width={400}
            height={400}
            sizes="(min-width: 768px) 33vw, 100vw"
            className="h-auto w-full rounded shadow"
          />
        </div>
        <div className="md:col-span-8">
          <h2 className="text-2xl font-bold uppercase">{profile.title}</h2>
          <p className="py-3 text-gray-600 italic">
            {profile.bio[0]}
          </p>
          <p className="text-gray-700">{profile.bio[1]}</p>
          <ul className="space-y-2 py-3">
            {profile.bio.slice(2, 5).map((pillar) => {
              const [label, ...detail] = pillar.split(":");
              return (
                <li key={label} className="text-sm text-gray-700">
                  <i className="bi bi-check2-circle mr-1 text-[var(--accent)]" aria-hidden="true" />
                  <strong>{label}:</strong>
                  {detail.join(":")}
                </li>
              );
            })}
          </ul>
          <p className="text-gray-700">{profile.bio[5]}</p>
          <div className="grid gap-6 py-3 sm:grid-cols-2">
            <ul className="space-y-2">
              {left.map((i) => (
                <li key={i.label} className="text-sm">
                  <i className={`bi ${i.icon} mr-1 text-[var(--accent)]`} aria-hidden="true" />
                  <strong>{i.label}:</strong> <span>{i.value}</span>
                </li>
              ))}
            </ul>
            <ul className="space-y-2">
              {right.map((i) => (
                <li key={i.label} className="text-sm">
                  <i className={`bi ${i.icon} mr-1 text-[var(--accent)]`} aria-hidden="true" />
                  <strong>{i.label}:</strong> <span>{i.value}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4">
            <a
              href={profile.cvUrl}
              download
              className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--accent)] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <i className="bi bi-download" aria-hidden="true" />
              Descargar CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
