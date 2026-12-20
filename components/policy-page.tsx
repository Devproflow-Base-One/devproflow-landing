import LangSwitcher from './lang-switcher';

type PolicyLink = { href: string; text: string };
type PolicyPara = { t: string; link?: PolicyLink; post?: string };
type PolicyItem = { b?: string; t: string; link?: PolicyLink; post?: string };
type PolicyDict = {
  title: string;
  updated: string;
  footer: string;
  sections: {
    h: string;
    paras?: PolicyPara[];
    items?: PolicyItem[];
    ordered?: boolean;
  }[];
};

function Link({ href, text }: { href: string; text: string }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="text-violet-400 underline"
    >
      {text}
    </a>
  );
}

export default function PolicyPage({ t }: { t: PolicyDict }) {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-20 max-w-3xl mx-auto">
      <div className="fixed top-4 right-4 z-50">
        <LangSwitcher compact />
      </div>
      <h1 className="text-4xl font-bold mb-2">{t.title}</h1>
      <p className="text-zinc-400 mb-10">{t.updated}</p>

      <section className="space-y-6 text-zinc-300 leading-relaxed">
        {t.sections.map((s) => (
          <div key={s.h}>
            <h2 className="text-xl font-semibold text-white mb-2">{s.h}</h2>
            {s.paras?.map((para, i) => (
              <p key={i} className={i > 0 ? 'mt-2' : undefined}>
                {para.t}{' '}
                {para.link && <Link href={para.link.href} text={para.link.text} />}
                {para.post && <> {para.post}</>}
              </p>
            ))}
            {s.items && (
              <ul
                className={`${
                  s.ordered ? 'list-decimal' : 'list-disc'
                } list-inside space-y-1 ${s.paras?.length ? 'mt-2' : ''}`}
              >
                {s.items.map((it, i) => (
                  <li key={i}>
                    {it.b && <strong>{it.b} </strong>}
                    {it.t}{' '}
                    {it.link && <Link href={it.link.href} text={it.link.text} />}
                    {it.post && <> {it.post}</>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      <footer className="mt-16 pt-8 border-t border-zinc-800 text-zinc-500 text-sm">
        <p>{t.footer}</p>
      </footer>
    </main>
  );
}
