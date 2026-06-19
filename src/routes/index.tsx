import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grupo VIP de Ofertas" },
      { name: "description", content: "Tenha acesso diário aos maiores cupons escondidos, bugs de preço e promoções secretas com até 80% de desconto." },
      { property: "og:title", content: "Grupo VIP de Ofertas" },
      { property: "og:description", content: "Tenha acesso diário aos maiores cupons escondidos, bugs de preço e promoções secretas com até 80% de desconto." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-slate-950 text-slate-100 font-sans antialiased selection:bg-emerald-500 selection:text-slate-950">
      {/* Navbar Minimalista */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="bg-gradient-to-r from-orange-500 to-yellow-500 text-transparent bg-clip-text font-black text-xl tracking-tight">VIP</span>
            <span className="text-xs uppercase tracking-widest bg-slate-900 px-2 py-1 rounded text-slate-400 border border-slate-800">Achadinhos</span>
          </div>
          <div className="flex gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1"><i className="fa-solid fa-circle text-emerald-500 text-[8px] animate-pulse"></i> Grupo Ativo</span>
          </div>
        </div>
      </header>

      {/* Seção Hero */}
      <main className="max-w-3xl mx-auto px-4 py-12 md:py-20 text-center">
        {/* Alerta de Escassez */}
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full text-xs text-amber-400 font-medium mb-6 animate-bounce">
          <i className="fa-solid fa-bolt"></i> Vagas limitadas para novos membros hoje
        </div>

        {/* Headline Principal */}
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight max-w-2xl mx-auto mb-6">
          Pare de rasgar dinheiro pagando <span className="bg-gradient-to-r from-orange-500 via-yellow-500 to-emerald-500 text-transparent bg-clip-text">preço cheio</span> na Shopee e Mercado Livre!
        </h1>

        {/* Subheadline */}
        <p className="text-base md:text-lg text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">
          Tenha acesso diário aos maiores cupons escondidos, bugs de preço e promoções secretas com até <span className="text-slate-200 font-semibold underline decoration-emerald-500 decoration-2">80% de desconto</span> antes que o estoque acabe.
        </p>

        {/* CTA Principal */}
        <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-2xl shadow-2xl max-w-lg mx-auto mb-16">
          <p className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-4">Clique abaixo para entrar gratuitamente</p>

          {/* COLOQUE SEU LINK DO WHATSAPP NO 'href' ABAIXO */}
          <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-lg p-4 rounded-xl shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-1 active:translate-y-0 duration-200">
            <i className="fa-brands fa-whatsapp text-2xl"></i>
            QUERO ENTRAR NO GRUPO VIP GRÁTIS
          </a>

          <div className="flex justify-center items-center gap-6 mt-4 text-xs text-slate-500">
            <span><i className="fa-solid fa-lock text-emerald-500"></i> Grupo Silencioso</span>
            <span><i className="fa-solid fa-check text-emerald-500"></i> 100% Gratuito</span>
          </div>
        </div>

        {/* Seção de Benefícios (Cards) */}
        <section className="text-left mb-16">
          <h2 className="text-xl md:text-2xl font-bold text-center mb-8">Por que você precisa estar no nosso grupo?</h2>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Card 1 */}
            <div className="bg-slate-900/50 border border-slate-900 p-5 rounded-xl flex gap-4">
              <div className="text-orange-500 text-xl pt-1"><i className="fa-solid fa-ticket"></i></div>
              <div>
                <h3 className="font-bold text-slate-200 mb-1">Cupons Exclusivos</h3>
                <p className="text-sm text-slate-400">Códigos de desconto especiais que não aparecem na página inicial dos aplicativos.</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-900/50 border border-slate-900 p-5 rounded-xl flex gap-4">
              <div className="text-yellow-500 text-xl pt-1"><i className="fa-solid fa-bug"></i></div>
              <div>
                <h3 className="font-bold text-slate-200 mb-1">Achadinhos e Bugs</h3>
                <p className="text-sm text-slate-400">Erros cometidos por vendedores que despencam o preço dos produtos por poucos minutos.</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-900/50 border border-slate-900 p-5 rounded-xl flex gap-4">
              <div className="text-emerald-500 text-xl pt-1"><i className="fa-solid fa-truck-fast"></i></div>
              <div>
                <h3 className="font-bold text-slate-200 mb-1">Filtro de Frete Grátis</h3>
                <p className="text-sm text-slate-400">Nossa equipe garimpa e prioriza apenas anúncios que oferecem entrega gratuita.</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-900/50 border border-slate-900 p-5 rounded-xl flex gap-4">
              <div className="text-blue-500 text-xl pt-1"><i className="fa-solid fa-shield-halved"></i></div>
              <div>
                <h3 className="font-bold text-slate-200 mb-1">Links 100% Seguros</h3>
                <p className="text-sm text-slate-400">Zero spam. Você só recebe links oficiais direcionados para dentro da Shopee ou Mercado Livre.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Como Funciona */}
        <section className="bg-slate-900/30 border border-slate-900/80 rounded-2xl p-6 md:p-8 text-left mb-16">
          <h2 className="text-xl md:text-2xl font-bold text-center mb-8">Como funciona o passo a passo?</h2>

          <div className="space-y-6 max-w-md mx-auto">
            <div className="flex gap-4 items-start">
              <div className="bg-orange-500 text-slate-950 font-black rounded-lg w-8 h-8 flex items-center justify-center shrink-0">1</div>
              <p className="text-sm text-slate-300 pt-1">Você entra no grupo clicando no botão desta página. O acesso não custa nada.</p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-yellow-500 text-slate-950 font-black rounded-lg w-8 h-8 flex items-center justify-center shrink-0">2</div>
              <p className="text-sm text-slate-300 pt-1">Nossa equipe passa o dia inteiro monitorando os sites para encontrar as melhores oportunidades reais.</p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-emerald-500 text-slate-950 font-black rounded-lg w-8 h-8 flex items-center justify-center shrink-0">3</div>
              <p className="text-sm text-slate-300 pt-1">Nós enviamos o link direto. Você clica, finaliza a compra direto no app oficial e economiza muito.</p>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="max-w-lg mx-auto">
          <h2 className="text-xl font-bold mb-4 text-amber-400"><i className="fa-solid fa-triangle-exclamation"></i> Atenção: O grupo lota rápido</h2>
          <p className="text-sm text-slate-400 mb-6">O WhatsApp tem um limite estrito de membros por grupo. Garanta seu lugar agora antes que o acesso seja fechado para novos membros.</p>

          {/* COLOQUE SEU LINK DO WHATSAPP NO 'href' ABAIXO */}
          <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 w-full bg-slate-100 hover:bg-white text-slate-950 font-bold p-4 rounded-xl transition-all transform hover:-translate-y-1 active:translate-y-0 duration-200">
            <i className="fa-brands fa-whatsapp text-xl text-emerald-600"></i>
            GARANTIR MINHA VAGA GRATUITA
          </a>
        </section>
      </main>

      {/* Rodapé */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-600">
        <p className="mb-2">Este site não possui vínculo direto com as empresas Shopee ou Mercado Livre.</p>
        <p>&copy; 2026 Achadinhos VIP - Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
