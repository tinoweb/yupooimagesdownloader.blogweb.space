
import React, { useState, useEffect } from 'react';
import {
  Download,
  Trash2,
  LayoutGrid,
  Info,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Code2,
  Image as ImageIcon,
  Loader2,
  Zap,
  ShieldCheck,
  ArrowRight,
  Maximize2,
  ChevronDown,
  Star,
  Plus,
  Minus,
  Check,
  Boxes,
  Clock,
  Rocket,
  Timer,
  AlertTriangle,
  Flame,
  Users
} from 'lucide-react';

// --- Componentes Auxiliares ---

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl hover:border-indigo-500/50 transition-all group">
    <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h4 className="text-xl font-bold text-white mb-3">{title}</h4>
    <p className="text-slate-400 leading-relaxed text-sm">{desc}</p>
  </div>
);

const PricingCard = ({ title, price, period, highlight, features, badge, href }: any) => (
  <div className={`relative flex flex-col p-8 rounded-3xl border ${highlight ? 'bg-slate-900 border-indigo-500 shadow-2xl shadow-indigo-500/10 scale-105 z-10' : 'bg-slate-900/40 border-slate-800'}`}>
    {badge && (
      <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest animate-pulse">
        {badge}
      </span>
    )}
    <div className="mb-8">
      <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-2">{title}</h3>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-black text-white">R$ {price}</span>
        <span className="text-slate-500 text-sm">{period}</span>
      </div>
    </div>
    <ul className="space-y-4 mb-8 flex-1">
      {features.map((f: string, i: number) => (
        <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
          <Check className="w-4 h-4 text-emerald-500 shrink-0" /> {f}
        </li>
      ))}
    </ul>
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-full py-4 rounded-xl font-black text-sm text-center transition-all active:scale-95 ${highlight ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20' : 'bg-slate-800 hover:bg-slate-700 text-white'}`}
    >
      QUERO ESSE AGORA
    </a>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-800 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-indigo-400 transition-colors"
      >
        <span className="text-lg font-bold text-white">{question}</span>
        {isOpen ? <Minus className="w-5 h-5 text-indigo-400" /> : <Plus className="w-5 h-5 text-slate-500" />}
      </button>
      {isOpen && (
        <div className="pb-6 animate-in fade-in slide-in-from-top-2 duration-300">
          <p className="text-slate-400 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
};

// --- App Principal ---

const App: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { minutes: prev.minutes - 1, seconds: 59 };
        return { minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-indigo-500/30 font-sans">
      {/* Navbar Premium */}
      <nav className="fixed top-0 z-[100] w-full border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl shadow-lg shadow-indigo-500/20">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">
              YUPOO IMAGES <span className="text-indigo-500">DOWNLOADER</span>
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-10 text-xs font-black uppercase tracking-widest text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Recursos</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">Processo</a>
            <a href="#pricing" className="hover:text-white transition-colors">Preços</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <button className="bg-white text-black px-6 py-3 rounded-full hover:bg-indigo-500 hover:text-white transition-all active:scale-95 shadow-xl">
              COMPRAR AGORA
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-24 left-1/4 w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-24 right-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-3/5 text-center lg:text-left space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <Zap className="w-3 h-3" /> Versão Profissional V4.0 Desktop
            </div>
            <h1 className="text-5xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter">
              Yupoo <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">
                Images Downloader.
              </span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
              PARE de perder horas salvando fotos manualmente. O **Yupoo Images Downloader** extrai álbuns inteiros em alta qualidade com 1 clique. A ferramenta definitiva para extrair fotos do Yupoo.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <button className="h-16 px-10 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-lg flex items-center gap-3 transition-all shadow-2xl shadow-indigo-600/30 active:scale-95">
                <Download className="w-6 h-6" /> BAIXAR SOFTWARE
              </button>
              <button className="h-16 px-10 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-black text-lg transition-all active:scale-95">
                VER DEMONSTRAÇÃO
              </button>
            </div>
          </div>
          <div className="lg:w-2/5 animate-in fade-in zoom-in-90 duration-1000 delay-300">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2.5rem] blur opacity-25"></div>
              <div className="relative bg-slate-900 border border-white/10 p-2 rounded-[2rem] shadow-2xl overflow-hidden">
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black" style={{ minHeight: '300px' }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/mYTT_dYaE2c?autoplay=1&mute=1"
                    title="YupooPhotoHero Premium - Demonstração"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Venda Agressiva e Escassez */}
      <section className="py-24 px-6 bg-red-600/5 border-y border-red-500/10">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-12">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-widest animate-bounce">
              <AlertTriangle className="w-4 h-4" /> ATENÇÃO: OFERTA LIMITADA
            </div>
            <h2 className="text-4xl lg:text-7xl font-black text-white leading-tight tracking-tighter">
              PARE DE TRABALHAR COMO UM ROBÔ <br />
              <span className="text-red-500">ENQUANTO SEUS CONCORRENTES VOAM!</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Enquanto você leva 1 hora para subir um álbum, nosso software faz isso em 10 segundos. O mercado de dropshipping não espera. Você vai continuar perdendo dinheiro ou vai profissionalizar sua operação hoje?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
            <div className="bg-slate-900 border border-red-500/20 p-8 rounded-3xl space-y-4">
              <div className="text-red-500 flex justify-center"><Timer className="w-12 h-12" /></div>
              <div className="text-4xl font-black text-white font-mono">
                {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Tempo para o desconto expirar</p>
            </div>
            <div className="bg-slate-900 border border-red-500/20 p-8 rounded-3xl space-y-4">
              <div className="text-red-500 flex justify-center"><Flame className="w-12 h-12" /></div>
              <div className="text-4xl font-black text-white">APENAS 4</div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Licenças Vitalícias Restantes</p>
            </div>
            <div className="bg-slate-900 border border-red-500/20 p-8 rounded-3xl space-y-4">
              <div className="text-red-500 flex justify-center"><Users className="w-12 h-12" /></div>
              <div className="text-4xl font-black text-white">124</div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Pessoas vendo esta oferta agora</p>
            </div>
          </div>

          <div className="w-full max-w-2xl bg-slate-800 h-4 rounded-full overflow-hidden border border-white/5">
            <div className="bg-red-600 h-full w-[94%] animate-pulse"></div>
          </div>
          <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">94% das licenças promocionais já foram resgatadas</p>

          <button className="group relative h-20 px-16 bg-red-600 hover:bg-red-500 text-white font-black text-2xl rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.4)] transition-all active:scale-95 overflow-hidden">
            <span className="relative z-10 flex items-center gap-3">
              QUERO MINHA LIBERDADE AGORA <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </button>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tighter">Por que o Yupoo Images Downloader é Indispensável?</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Desenvolvido por quem entende de escala e automação. Não é apenas um baixador, é sua vantagem competitiva.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard icon={<Boxes />} title="Escala Ilimitada" desc="Baixe centenas de álbuns por dia sem bloqueios. Nossa tecnologia de rotação inteligente protege sua operação." />
            <FeatureCard icon={<ShieldCheck />} title="Segurança Militar" desc="Software 100% limpo. Seus dados e sua conta Yupoo estão protegidos. Nós não pedimos sua senha." />
            <FeatureCard icon={<Zap />} title="Turbo Download" desc="Extração multi-thread que utiliza 100% da sua banda para baixar pastas completas em segundos." />
            <FeatureCard icon={<Maximize2 />} title="Resolução 4K" desc="Nada de prints ou fotos borradas. Baixe o arquivo original enviado pelo fornecedor no Yupoo." />
            <FeatureCard icon={<Clock />} title="Zero Manutenção" desc="Esqueça scripts que param de funcionar. Atualizamos o software automaticamente toda semana." />
            <FeatureCard icon={<Star />} title="ROI Imediato" desc="O software se paga no primeiro dia. Calcule quanto vale sua hora de trabalho e veja a economia." />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 px-6 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tighter">Simples. Rápido. Infalível.</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
            <div className="absolute top-1/2 left-0 w-full h-px bg-slate-800 -translate-y-1/2 hidden lg:block"></div>
            {[
              { step: "01", title: "Cole a URL", desc: "Copie o link do álbum YUPOO e jogue no software." },
              { step: "02", title: "Defina a Pasta", desc: "Escolha onde quer que as fotos sejam organizadas magicamente." },
              { step: "03", title: "Lucro", desc: "Suas fotos estão prontas para subir na Shopify, Nuvemshop ou Instagram." }
            ].map((s, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center space-y-6">
                <div className="w-16 h-16 bg-indigo-600 text-white font-black text-xl rounded-full flex items-center justify-center border-4 border-[#020617] ring-8 ring-indigo-600/10">
                  {s.step}
                </div>
                <h4 className="text-2xl font-bold text-white">{s.title}</h4>
                <p className="text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="bg-red-600/10 text-red-500 inline-block px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-red-500/20 mb-4">Escolha o plano ideal para você</div>
            <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tighter">Escolha Sua Arma de Vendas</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Preço Simples e Transparente. Baixe o programa e adquira a licença do plano que melhor se adequa às suas necessidades.</p>

            {/* Botão de Download */}
            <div className="mt-12 p-8 bg-slate-900/50 border border-slate-800 rounded-3xl max-w-2xl mx-auto">
              <a
                href="https://drive.google.com/drive/folders/10-0K01XMqsa8AKBUky1V4xgK-nJZ966h?usp=sharing"
                target="_blank"
                className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-2xl font-black text-xl hover:bg-indigo-500 hover:text-white transition-all transform hover:scale-105 shadow-2xl"
              >
                <Download className="w-7 h-7" /> Baixar YupooPhotoHero (Versão Demo)
              </a>
              <p className="mt-4 text-xs text-slate-500 font-bold uppercase tracking-widest">
                *Versão sem licença para teste. Adquira uma licença abaixo para usar sem limitações.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <PricingCard
              title="Plano Mensal"
              price="59"
              period="/mês"
              features={["Downloads ilimitados", "Licença válida por 30 dias", "Suporte por e-mail", "Atualizações incluídas"]}
              href="https://checkout.perfectpay.com.br/pay/PPU38CQ19DU"
            />
            <PricingCard
              title="Plano Trimestral"
              price="159"
              period="/trimestre"
              features={["Downloads ilimitados", "Licença válida por 90 dias", "Suporte por e-mail", "Atualizações incluídas"]}
              href="https://checkout.perfectpay.com.br/pay/PPU38CQ19EF"
            />
            <PricingCard
              title="Plano Semestral"
              price="299"
              period="/semestre"
              highlight
              badge="O MAIS VENDIDO"
              features={["Downloads ilimitados", "Licença válida por 180 dias", "Suporte prioritário", "Atualizações incluídas"]}
              href="https://checkout.perfectpay.com.br/pay/PPU38CQ19EM"
            />
            <PricingCard
              title="Acesso Vitalício"
              price="340"
              period="pagamento único"
              badge="ESGOTANDO"
              features={["Downloads ilimitados", "Licença vitalícia", "Suporte prioritário", "Todas as atualizações futuras"]}
              href="https://checkout.perfectpay.com.br/pay/PPU38CPICGJ"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-black text-white mb-16 tracking-tighter">Quem Já Profissionalizou Aprovou</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Carlos Silva", role: "Dropshipper", text: "Mudou completamente minha agilidade. O que levava horas agora leva minutos." },
              { name: "Ana Mendes", role: "Importadora", text: "Excelente software. A extração em massa é muito rápida e confiável." },
              { name: "Ricardo J.", role: "Revendedor", text: "A versão vitalícia é o melhor investimento que fiz para minha loja este ano." },
              { name: "Julia F.", role: "Influencer", text: "Simples de usar e as fotos vêm sempre em alta qualidade. Recomendo muito!" },
              { name: "Marcos T.", role: "Agência", text: "Suporte nota 10. Tive uma dúvida na instalação e resolveram em minutos." },
              { name: "Paula G.", role: "E-commerce", text: "O melhor extrator de Yupoo que já testei. Não trava e baixa tudo certinho." },
              { name: "Danilo X.", role: "Empreendedor", text: "Essencial para quem trabalha com catálogos grandes do Yupoo." },
              { name: "Beatriz L.", role: "Fashion Buyer", text: "O download automático economiza muito tempo. Interface muito bonita." }
            ].map((t, i) => (
              <div key={i} className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 text-left space-y-4">
                <div className="flex text-amber-500 gap-1"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
                <p className="text-slate-400 text-sm italic">"{t.text}"</p>
                <div>
                  <p className="text-white font-bold text-sm">{t.name}</p>
                  <p className="text-slate-600 text-[10px] uppercase font-bold tracking-widest">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black text-white mb-12 text-center tracking-tighter">Dúvidas Comuns</h2>
          <div className="space-y-2">
            <FAQItem question="Como recebo o software?" answer="O envio é imediato após a confirmação do pagamento. Você recebe o link de download e sua chave de licença no e-mail cadastrado." />
            <FAQItem question="Posso usar em quantos computadores?" answer="A licença padrão é válida para 1 computador por vez, garantindo a segurança e estabilidade da sua chave." />
            <FAQItem question="O software é seguro?" answer="Sim, o software é assinado digitalmente e passa por verificações rigorosas. Não acessamos seus dados privados." />
            <FAQItem question="E se o Yupoo mudar o site?" answer="Nossa equipe monitora o Yupoo diariamente. Se houver mudanças, lançamos uma atualização automática em questão de horas." />
            <FAQItem question="Tem suporte se eu precisar?" answer="Com certeza. Temos suporte técnico via WhatsApp e E-mail para todos os clientes licenciados." />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-gradient-to-br from-red-600 to-indigo-900 rounded-[3rem] p-12 lg:p-20 overflow-hidden shadow-2xl shadow-red-600/20 text-center space-y-8">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full blur-3xl"></div>
            </div>
            <div className="relative z-10 space-y-4">
              <h2 className="text-4xl lg:text-7xl font-black text-white leading-tight tracking-tighter">ÚLTIMA CHAMADA PARA <br /> O PRÓXIMO NÍVEL.</h2>
              <p className="text-white/80 text-lg max-w-xl mx-auto">Não deixe para amanhã a automação que vai dobrar seu faturamento hoje.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 rounded-3xl inline-flex flex-col items-center">
                <span className="text-white/60 text-[10px] font-black uppercase tracking-widest">Oferta Vitalícia</span>
                <span className="text-4xl font-black text-white">R$ 340</span>
              </div>
              <button className="h-20 px-16 bg-white text-red-600 hover:bg-slate-100 font-black text-2xl rounded-2xl shadow-2xl transition-all active:scale-95">
                GARANTIR MINHA LICENÇA
              </button>
              <div className="flex gap-4 text-white/50 text-[10px] font-bold uppercase tracking-widest">
                <span>Garantia de 7 dias</span>
                <span>Pagamento Seguro</span>
                <span>Acesso Imediato</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Rocket className="w-5 h-5 text-indigo-500" />
            <span className="text-xl font-black text-white tracking-tighter">YUPOO IMAGES <span className="text-indigo-500">DOWNLOADER</span></span>
          </div>
          <div className="flex gap-8 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <a href="#" className="hover:text-indigo-400 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Termos</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Contato</a>
          </div>
          <p className="text-xs text-slate-600">© 2026 YupooPhotoHero. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
