import { resume } from "@/data/resume";

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container section-title mx-auto">
        <h2>Currículum</h2>
        <p>{resume.intro}</p>
      </div>

      <div className="container mx-auto">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mt-4 mb-5 text-xl font-bold">
              Educación
            </h3>
            <div className="border-l-2 border-[var(--accent)] pb-5 pl-4">
              <h4 className="text-lg font-bold uppercase">
                {resume.summary.name}
              </h4>
              <p className="my-2 text-gray-600">
                <em>{resume.summary.intro}</em>
              </p>
              <ul className="space-y-1 text-sm text-gray-700">
                {resume.summary.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            {resume.groups
              .filter((g) => g.heading === "Educación")
              .map((g) => g.items)
              .flat()
              .map((item) => (
                <div
                  key={item.title}
                  className="border-l-2 border-[var(--accent)] pb-5 pl-4"
                >
                  <h4 className="text-lg font-bold uppercase">
                    {item.title}
                  </h4>
                  <h5 className="mt-1 text-sm text-gray-500">
                    {item.period}
                  </h5>
                  <p className="my-2 text-sm text-gray-600">
                    <em>{item.subtitle}</em>
                  </p>
                  {item.description && (
                    <p className="text-sm text-gray-700">{item.description}</p>
                  )}
                </div>
              ))}
          </div>

          <div>
            <h3 className="mt-4 mb-5 text-xl font-bold">
              Experiencia Profesional
            </h3>
            {resume.groups
              .filter((g) => g.heading === "Experiencia Profesional")
              .map((g) => g.items)
              .flat()
              .map((item) => (
                <div
                  key={item.title}
                  className="border-l-2 border-[var(--accent)] pb-5 pl-4"
                >
                  <h4 className="text-lg font-bold uppercase">
                    {item.title}
                  </h4>
                  <h5 className="mt-1 text-sm text-gray-500">
                    {item.period}
                  </h5>
                  <p className="my-2 text-sm text-gray-600">
                    <em>{item.subtitle}</em>
                  </p>
                  {item.bullets && (
                    <ul className="list-disc space-y-1 pl-5 text-sm text-gray-700">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
