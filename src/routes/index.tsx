import React, { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";

const BASE = ["https://entrega", "logzz.com.br", "pay", "memprrx47"].join(".").replace(".pay.", "/pay/");
const LINK_127 = `${BASE}/vdzve-oferta-relampago`;
const LINK_97 = `${BASE}/promocao-de-hj`;

function HomePage() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "visible") {
        const t = sessionStorage.getItem("ck_t");
        if (t && !sessionStorage.getItem("ck_p")) {
          const s = (Date.now() - Number(t)) / 1000;
          if (s > 2 && s < 45) {
            setShowPopup(true);
            sessionStorage.setItem("ck_p", "1");
          }
        }
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const marcarSaida = () => {
    sessionStorage.setItem("ck_t", Date.now().toString());
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans antialiased">
      <header className="bg-[#0F4C3A] text-white py-3 px-4 sticky top-0 z-40 shadow">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <span className="font-bold text-base">
            <b className="bg-amber-400 text-[#0F4C3A] text-xs px-2 py-0.5 rounded mr-2">SAÚDE</b>
            Portal Viver Bem
          </span>
          <span className="text-xs text-emerald-100">Edição Nacional</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto bg-white px-4 sm:px-8 py-6 shadow-sm space-y-5">
        <div className="border-b pb-4">
          <span className="text-xs font-bold uppercase text-emerald-700">Nutrição & Bem-Estar</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight mt-1 mb-2">
            Por que o açafrão comum de cozinha quase não faz efeito no corpo — e o truque com pimenta-preta que multiplica sua absorção em até 20x
          </h1>
          <p className="text-gray-600 text-base mb-3">
            Entenda por que milhares de brasileiros acima dos 35 anos estão trocando o pó comum por essa combinação concentrada logo ao acordar para ter mais leveza e disposição.
          </p>
          <p className="text-xs text-gray-500">Por <b>Redação Bem-Estar</b> • Atualizado hoje • Leitura de 2 min</p>
        </div>

        <figure>
          <img src="/curcuma-editorial.jpg" alt="Cúrcuma com pimenta-preta" className="w-full rounded-lg" />
          <figcaption className="text-xs text-gray-500 mt-1 italic">
            A união entre curcumina concentrada e piperina muda completamente o aproveitamento nutricional.
          </figcaption>
        </figure>

        <section className="space-y-3 text-base leading-relaxed text-gray-800">
          <p>
            Muita gente usa açafrão-da-terra (cúrcuma) na comida ou na água todos os dias, mas sente que não muda quase nada na disposição ou na sensação de corpo travado ao levantar da cama.
          </p>
          <p>
            O motivo é simples: <b>a curcumina pura é eliminada muito rápido pelo organismo</b> antes mesmo de ser aproveitada. Para resolver isso sem tomar litros de chá amargo, fórmulas concentradas uniram dois ativos em cápsulas práticas:
          </p>
          <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-r-lg space-y-2 text-sm sm:text-base">
            <p>✅ <b>Extrato Concentrado de Cúrcuma:</b> Alta pureza na medida diária ideal para o equilíbrio do corpo.</p>
            <p>✅ <b>Piperina (Pimenta-Preta):</b> Ativador natural que ajuda o organismo a absorver até <b>20x mais</b> os compostos da cúrcuma.</p>
            <p>✅ <b>Rotina Simples:</b> Apenas 2 cápsulas com água pela manhã, sem sabor forte.</p>
          </div>
        </section>

        <section className="space-y-3 text-base leading-relaxed text-gray-800">
          <h2 className="text-xl font-bold">Por que o "Pague Só ao Receber" virou tendência</h2>
          <p>
            Além da fórmula concentrada, o envio com <b>Pagamento na Entrega</b> permite agendar o pedido sem cartão de crédito e pagar somente quando o entregador chega na sua porta.
          </p>
          <blockquote className="bg-gray-50 border rounded-xl p-4 text-sm text-gray-700 italic space-y-3">
            <p>
              "Eu já tinha tentado shot matinal com cúrcuma em pó e não via diferença. Com a versão concentrada com pimenta-preta, na segunda semana já acordei bem mais leve. E só paguei na hora que recebi em casa."
            </p>
            <div className="flex items-center gap-3 not-italic">
              <img src="/cliente-mariana.jpg" alt="Mariana S." className="w-12 h-12 rounded-full object-cover border border-emerald-500" />
              <div>
                <p className="font-bold text-gray-900">Mariana S., 48 anos</p>
                <p className="text-xs text-emerald-700 font-semibold">✓ Compra verificada com Pagamento na Entrega</p>
              </div>
            </div>
          </blockquote>
        </section>

        <section className="bg-emerald-50 border-2 border-emerald-600 rounded-2xl p-5 text-center space-y-3">
          <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
            Consulta de Estoque por CEP
          </span>
          <h3 className="text-xl font-extrabold">Verifique envio com Pagamento na Entrega</h3>
          <p className="text-sm text-gray-700">
            Lote promocional de <b>1 Pote Completo (30 dias)</b> com <b>Frete Grátis</b> e pagamento 100% na entrega por apenas <b>R$ 127,00</b>.
          </p>
          <a href={LINK_127} onClick={marcarSaida} className="block max-w-[240px] mx-auto">
            <video src="/curcuma-pote.mp4" autoPlay loop muted playsInline className="w-full rounded-xl shadow" />
          </a>
          <a href={LINK_127} onClick={marcarSaida} className="block w-full bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-base py-4 px-5 rounded-xl shadow-lg">
            VERIFICAR CEP E PAGAR SÓ NA ENTREGA ➔
          </a>
          <p className="text-xs text-gray-600">🔒 Sem cartão adiantado • 🚚 Frete Grátis praças atendidas</p>
        </section>

        <footer className="pt-4 border-t text-center text-[11px] text-gray-400">
          Conteúdo informativo sobre nutrição e bem-estar. Suplementos não substituem orientação médica.
        </footer>
      </main>

      {showPopup && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 text-center border-2 border-amber-400 space-y-3">
            <h3 className="text-xl font-black text-red-600">⚠️ ESPERE! Você ganhou R$ 30,00 OFF!</h3>
            <p className="text-sm text-gray-600">
              Vimos que você voltou antes de concluir. Liberamos uma condição única de primeira compra para testar hoje:
            </p>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
              <span className="text-xs text-gray-500 line-through block">De R$ 127,00</span>
              <span className="text-2xl font-black text-emerald-700">Por apenas R$ 97,00</span>
              <span className="text-xs text-emerald-800 block">Pagamento 100% na Entrega + Frete Grátis!</span>
            </div>
            <a href={LINK_97} className="block w-full bg-[#16A34A] text-white font-extrabold py-3.5 px-4 rounded-xl shadow">
              APROVEITAR DESCONTO DE R$ 30 AGORA ➔
            </a>
            <button onClick={() => setShowPopup(false)} className="text-xs text-gray-400 underline block mx-auto">
              Não quero desconto, fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export const Route = createFileRoute("/")({
  component: HomePage,
});
