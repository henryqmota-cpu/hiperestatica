import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Cpu, Play, Wrench } from 'lucide-react';
import { SOFTWARE, SOFTWARE_STATUS_LABEL, type SoftwareItem, type SoftwareStatus } from '../data/software';
import { BeamLabSection } from '../features/beam-solver/BeamLabSection';
import { setConsultHandoff } from '../features/triage/consultHandoff';
import type { PageProps } from '../navigation';

const STATUS_STYLE: Record<SoftwareStatus, string> = {
  disponivel: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  beta: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  'em-desenvolvimento': 'border-slate-600 bg-slate-800 text-slate-400',
};

function SoftwareCard({
  item,
  isOpen,
  onToggle,
}: {
  item: SoftwareItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const isAvailable = item.status !== 'em-desenvolvimento';

  return (
    <article
      className={`flex flex-col justify-between rounded-lg border bg-slate-900/60 p-6 transition-colors ${
        isOpen ? 'border-amber-500/60' : 'border-slate-800 hover:border-slate-700'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-700 bg-slate-950 text-amber-400">
            {item.embedded ? <Cpu className="h-5 w-5" aria-hidden="true" /> : <Wrench className="h-5 w-5" aria-hidden="true" />}
          </div>
          <span
            className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${STATUS_STYLE[item.status]}`}
          >
            {SOFTWARE_STATUS_LABEL[item.status]}
          </span>
        </div>
        <h3 className="mt-5 text-lg font-bold leading-snug text-white">{item.name}</h3>
        <p className="mt-1 text-sm font-medium text-amber-300/90">{item.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-slate-800 pt-4">
        {item.embedded ? (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={`app-${item.id}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer"
          >
            {isOpen ? (
              <>
                Fechar ferramenta <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" /> Abrir ferramenta
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        ) : item.link && isAvailable ? (
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-amber-500 hover:text-amber-300"
          >
            Acessar <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <span className="block w-full rounded-md border border-dashed border-slate-700 px-4 py-2.5 text-center font-mono text-xs text-slate-500">
            {item.status === 'beta' ? 'Acesso beta sob convite' : 'Em breve'}
          </span>
        )}
      </div>
    </article>
  );
}

export function SoftwarePage({ onNavigate }: PageProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    const next = openId === id ? null : id;
    setOpenId(next);
    if (next) {
      window.setTimeout(() => {
        document.getElementById(`app-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  };

  const handleRequestConsult = (contextSummary: string) => {
    setConsultHandoff({ service: 'consultoria', context: contextSummary });
    onNavigate('servicos');
  };

  return (
    <div className="bg-slate-950 text-slate-100">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-amber-400">
          Softwares &amp; Ferramentas
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ferramentas técnicas feitas por quem calcula e fiscaliza.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          Webapps autorais para análise estrutural, orçamento e gestão de obras públicas. Alguns
          já estão disponíveis para uso direto no navegador; outros estão em desenvolvimento.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SOFTWARE.map((item) => (
            <SoftwareCard
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>
      </section>

      {openId === 'beam-solver' && (
        <div id="app-beam-solver" className="scroll-mt-20">
          <BeamLabSection onRequestConsult={handleRequestConsult} />
        </div>
      )}
    </div>
  );
}
