# Deal Hunter Hub

Substitua todo o conteúdo do arquivo principal por este código HTML e tailwind css que criei 

<!DOCTYPE html>

<html lang="pt-BR">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Grupo VIP de Ofertas</title>

    <script src="https://tailwindcss.com"></script>

    <link rel="stylesheet" href="https://cloudflare.com">

</head>

<body class="bg-slate-950 text-slate-100 font-sans antialiased selection:bg-emerald-500 selection:text-slate-950">

    <!-- Navbar Minimalista -->

    <header class="border-b border-slate-900 bg-slate-950/80 backdrop-blur sticky top-0 z-50">

        <div class="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">

            <div class="flex items-center gap-2">

                <span class="bg-gradient-to-r from-orange-500 to-yellow-500 text-transparent bg-clip-text font-black text-xl tracking-tight">VIP</span>

                <span class="text-xs uppercase tracking-widest bg-slate-900 px-2 py-1 rounded text-slate-400 border border-slate-800">Achadinhos</span>

            </div>

            <div class="flex gap-3 text-xs text-slate-400">

                <span class="flex items-center gap-1"><i class="fa-solid fa-circle text-emerald-500 text-[8px] animate-pulse"></i> Grupo Ativo</span>

            </div>

        </div>

    </header>

    <!-- Seção Hero -->

    <main class="max-w-3xl mx-auto px-4 py-12 md:py-20 text-center">

        <!-- Alerta de Escassez -->

        <div class="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full text-xs text-amber-400 font-medium mb-6 animate-bounce">

            <i class="fa-solid fa-bolt"></i> Vagas limitadas para novos membros hoje

        </div>

        <!-- Headline Principal -->

        <h1 class="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight max-w-2xl mx-auto mb-6">

            Pare de rasgar dinheiro pagando <span class="bg-gradient-to-r from-orange-500 via-yellow-500 to-emerald-500 text-transparent bg-clip-text">preço cheio</span> na Shopee e Mercado Livre!

        </h1>

        <!-- Subheadline -->

        <p class="text-base md:text-lg text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">

            Tenha acesso diário aos maiores cupons escondidos, bugs de preço e promoções secretas com até <span class="text-slate-200 font-semibold underline decoration-emerald-500 decoration-2">80% de desconto</span> antes que o estoque acabe.

        </p>

        <!-- CTA Principal -->

        <div class="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-2xl shadow-2xl max-w-lg mx-auto mb-16">

            <p class="text-xs uppercase tracking-wider text-slate-400 font-bold mb-4">Clique abaixo para entrar gratuitamente</p>

            

            <!-- COLOQUE SEU LINK DO WHATSAPP NO 'href' ABAIXO -->

            <a href="https://whatsapp.com" target="_blank" class="flex items-center justify-center gap-3 w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-lg p-4 rounded-xl shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-1 active:translate-y-0 duration-200">

                <i class="fa-brands fa-whatsapp text-2xl"></i>

                QUERO ENTRAR NO GRUPO VIP GRÁTIS

            </a>

            

            <div class="flex justify-center items-center gap-6 mt-4 text-xs text-slate-500">

                <span><i class="fa-solid fa-lock text-emerald-500"></i> Grupo Silencioso</span>

                <span><i class="fa-solid fa-check text-emerald-500"></i> 100% Gratuito</span>

            </div>

        </div>

        <!-- Seção de Benefícios (Cards) -->

        <section class="text-left mb-16">

            <h2 class="text-xl md:text-2xl font-bold text-center mb-8">Por que você precisa estar no nosso grupo?</h2>

            

            <div class="grid md:grid-cols-2 gap-4">

                <!-- Card 1 -->

                <div class="bg-slate-900/50 border border-slate-900 p-5 rounded-xl flex gap-4">

                    <div class="text-orange-500 text-xl pt-1"><i class="fa-solid fa-ticket"></i></div>

                    <div>

                        <h3 class="font-bold text-slate-200 mb-1">Cupons Exclusivos</h3>

                        <p class="text-sm text-slate-400">Códigos de desconto especiais que não aparecem na página inicial dos aplicativos.</p>

                    </div>

                </div>

                <!-- Card 2 -->

                <div class="bg-slate-900/50 border border-slate-900 p-5 rounded-xl flex gap-4">

                    <div class="text-yellow-500 text-xl pt-1"><i class="fa-solid fa-bug"></i></div>

                    <div>

                        <h3 class="font-bold text-slate-200 mb-1">Achadinhos e Bugs</h3>

                        <p class="text-sm text-slate-400">Erros cometidos por vendedores que despencam o preço dos produtos por poucos minutos.</p>

                    </div>

                </div>

                <!-- Card 3 -->

                <div class="bg-slate-900/50 border border-slate-900 p-5 rounded-xl flex gap-4">

                    <div class="text-emerald-500 text-xl pt-1"><i class="fa-solid fa-truck-fast"></i></div>

                    <div>

                        <h3 class="font-bold text-slate-200 mb-1">Filtro de Frete Grátis</h3>

                        <p class="text-sm text-slate-400">Nossa equipe garimpa e prioriza apenas anúncios que oferecem entrega gratuita.</p>

                    </div>

                </div>

                <!-- Card 4 -->

                <div class="bg-slate-900/50 border border-slate-900 p-5 rounded-xl flex gap-4">

                    <div class="text-blue-500 text-xl pt-1"><i class="fa-solid fa-shield-halved"></i></div>

                    <div>

                        <h3 class="font-bold text-slate-200 mb-1">Links 100% Seguros</h3>

                        <p class="text-sm text-slate-400">Zero spam. Você só recebe links oficiais direcionados para dentro da Shopee ou Mercado Livre.</p>

                    </div>

                </div>

            </div>

        </section>

        <!-- Como Funciona -->

        <section class="bg-slate-900/30 border border-slate-900/80 rounded-2xl p-6 md:p-8 text-left mb-16">

            <h2 class="text-xl md:text-2xl font-bold text-center mb-8">Como funciona o passo a passo?</h2>

            

            <div class="space-y-6 max-w-md mx-auto">

                <div class="flex gap-4 items-start">

                    <div class="bg-orange-500 text-slate-950 font-black rounded-lg w-8 h-8 flex items-center justify-center shrink-0">1</div>

                    <p class="text-sm text-slate-300 pt-1">Você entra no grupo clicando no botão desta página. O acesso não custa nada.</p>

                </div>

                <div class="flex gap-4 items-start">

                    <div class="bg-yellow-500 text-slate-950 font-black rounded-lg w-8 h-8 flex items-center justify-center shrink-0">2</div>

                    <p class="text-sm text-slate-300 pt-1">Nossa equipe passa o dia inteiro monitorando os sites para encontrar as melhores oportunidades reais.</p>

                </div>

                <div class="flex gap-4 items-start">

                    <div class="bg-emerald-500 text-slate-950 font-black rounded-lg w-8 h-8 flex items-center justify-center shrink-0">3</div>

                    <p class="text-sm text-slate-300 pt-1">Nós enviamos o link direto. Você clica, finaliza a compra direto no app oficial e economiza muito.</p>

                </div>

            </div>

        </section>

        <!-- CTA Final -->

        <section class="max-w-lg mx-auto">

            <h2 class="text-xl font-bold mb-4 text-amber-400"><i class="fa-solid fa-triangle-exclamation"></i> Atenção: O grupo lota rápido</h2>

            <p class="text-sm text-slate-400 mb-6">O WhatsApp tem um limite estrito de membros por grupo. Garanta seu lugar agora antes que o acesso seja fechado para novos membros.</p>

            

            <!-- COLOQUE SEU LINK DO WHATSAPP NO 'href' ABAIXO -->

            <a href="https://whatsapp.com" target="_blank" class="flex items-center justify-center gap-3 w-full bg-slate-100 hover:bg-white text-slate-950 font-bold p-4 rounded-xl transition-all transform hover:-translate-y-1 active:translate-y-0 duration-200">

                <i class="fa-brands fa-whatsapp text-xl text-emerald-600"></i>

                GARANTIR MINHA VAGA GRATUITA

            </a>

        </section>

    </main>

    <!-- Rodapé -->

    <footer class="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-600">

        <p class="mb-2">Este site não possui vínculo direto com as empresas Shopee ou Mercado Livre.</p>

        <p>&copy; 2026 Achadinhos VIP - Todos os direitos reservados.</p>

    </footer>

</body>

</html>

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/11dfdd8a-32e5-445e-a176-eace59c01ecb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
