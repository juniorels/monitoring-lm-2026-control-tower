/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronRight, 
  Users, 
  Target, 
  TrendingUp, 
  TrendingDown,
  Cpu, 
  CheckCircle2, 
  ArrowRight,
  LayoutGrid,
  History,
  AlertTriangle,
  Headset,
  RefreshCcw,
  MapPin,
  MessageSquare,
  Bot,
  Smartphone,
  BarChart3,
  ArrowUpRight,
  Zap,
  Clock,
  Bell,
  Truck,
  Package
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area,
  ReferenceLine,
  ReferenceArea,
  BarChart,
  Bar,
  Cell,
  LabelList
} from "recharts";

const AnyReferenceArea = ReferenceArea as any;

const chartData = [
  { name: "Jan", produtividade: 20, delivered: 15.3, aporte: 0.20 },
  { name: "Fev", produtividade: 19, delivered: 19.3, aporte: 0.21 },
  { name: "Mar", produtividade: 18, delivered: 16.1, aporte: 0.21 },
  { name: "Abr", produtividade: 17, delivered: 15.7, aporte: 0.21 },
  { name: "Mai", produtividade: 19, delivered: 17.5, aporte: 0.21 },
  { name: "Jun", produtividade: 27, delivered: 15.3, aporte: 0.21 },
  { name: "Jul", produtividade: 27, delivered: 16.8, aporte: 0.22 },
  { name: "Ago", produtividade: 25, delivered: 16.1, aporte: 0.21 },
  { name: "Set", produtividade: 28, delivered: 16.0, aporte: 0.22 },
  { name: "Out", produtividade: 28, delivered: 14.9, aporte: 0.23 },
  { name: "Nov", produtividade: 31, delivered: 13.8, aporte: 0.25 },
  { name: "Dez", produtividade: 36, delivered: 14.5, aporte: 0.26 }
];

const waterfallData = [
  { name: "Baseline '25", value: [0, 0.22], total: "0.22%", diff: "", color: "#666" },
  { name: "Q1 '26", value: [0.22, 0.34], total: "0.34%", diff: "+0.12", color: "#FFE600" },
  { name: "Q2 '26", value: [0.34, 0.54], total: "0.54%", diff: "+0.20", color: "#FFE600" },
  { name: "Q3 '26", value: [0.54, 0.65], total: "0.65%", diff: "+0.11", color: "#FFE600" },
  { name: "Q4 '26", value: [0.65, 0.89], total: "0.89%", diff: "+0.24", color: "#FFE600" },
  { name: "Target FY26", value: [0, 0.89], total: "0.89%", diff: "", color: "#FFE600" },
];

const COLORS = {
  mlYellow: "#FFE600",
  mlBlack: "#141414",
  mlGray: "#F5F5F5",
  mlText: "#333333",
};

export default function App() {
  const [isStructureVisible, setIsStructureVisible] = useState(false);
  const [password, setPassword] = useState("");

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "102030") {
      setIsStructureVisible(true);
    } else {
      alert("Senha incorreta");
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#333]">
      {/* Navigation / Header */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-black/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FFE600] rounded-full flex items-center justify-center font-bold text-xs">ML</div>
          <span className="font-semibold tracking-tight text-sm uppercase">Control Tower</span>
        </div>
          <div className="flex gap-8 text-xs font-medium uppercase tracking-widest text-gray-500">
            <a href="#hero" className="hover:text-black transition-colors">Início</a>
            <a href="#agenda" className="hover:text-black transition-colors">Agenda</a>
            {isStructureVisible && <a href="#structure" className="hover:text-black transition-colors">Estrutura</a>}
            <a href="#case-center" className="hover:text-black transition-colors">Case Center</a>
            <a href="#devos" className="hover:text-black transition-colors">DEVOS</a>
            <a href="#monitoring-lm" className="hover:text-black transition-colors">Monitoring LM</a>
          </div>
      </nav>

      {/* Section 1: Hero / Cover */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#141414]">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="/capa_monitoramento.png" 
            alt="Logistics Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        <img src="/mercado_livre.png" alt="Mercado Livre Logo" className="absolute top-24 left-6 z-20 w-[100px] h-auto mix-blend-screen contrast-[200%] brightness-125" referrerPolicy="no-referrer" />
        <img src="/mercado_livre.png" alt="Mercado Livre Logo" className="absolute top-24 right-6 z-20 w-[100px] h-auto mix-blend-screen contrast-[200%] brightness-125" referrerPolicy="no-referrer" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-[#FFE600] text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-full mb-6">
              Control Tower
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter leading-[0.9] mb-6">
              MONITORING <br />
              <span className="text-[#FFE600]">LAST MILE</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed mb-8">
              A evolução do Control Tower através da integração de GenAI e reestruturação estratégica para o próximo nível de monitoramento.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Agenda */}
      <section id="agenda" className="min-h-screen flex flex-col justify-center py-12 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-3">Agenda</h2>
            <div className="h-1 w-16 bg-[#FFE600]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(isStructureVisible
              ? [
                  { id: "01", title: "Equipe", desc: "Apresentação da área.", icon: <Users size={24} />, link: "#structure" },
                  { id: "02", title: "Case Center", desc: "Histórico de processos e projetos 2026.", icon: <Headset size={24} />, link: "#case-center" },
                  { id: "03", title: "DEVOS", desc: "Melhorias implantadas, resultados reais e oportunidades.", icon: <RefreshCcw size={24} />, link: "#devos" },
                  { id: "04", title: "Monitoring LM", desc: "Otimizações aplicadas, performance e visão do futuro.", icon: <MapPin size={24} />, link: "#monitoring-lm" },
                ]
              : [
                  { id: "01", title: "Case Center", desc: "Histórico de processos e projetos 2026.", icon: <Headset size={24} />, link: "#case-center" },
                  { id: "02", title: "DEVOS", desc: "Melhorias implantadas, resultados reais e oportunidades.", icon: <RefreshCcw size={24} />, link: "#devos" },
                  { id: "03", title: "Monitoring LM", desc: "Otimizações aplicadas, performance e visão do futuro.", icon: <MapPin size={24} />, link: "#monitoring-lm" },
                ]
            ).map((item: any, idx) => (
              <motion.a 
                href={item.link}
                key={item.id}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-black/5 flex flex-col h-full group"
              >
                <div className="text-gray-300 font-bold text-5xl mb-6">{item.id}</div>
                <div className="p-3 bg-[#FFE600]/10 rounded-xl w-fit mb-6 text-[#141414]">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-grow">
                  {item.desc}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Structure Comparison */}
      {!isStructureVisible ? (
        <section className="min-h-screen flex flex-col justify-center py-12 bg-white overflow-hidden">
          <div className="max-w-[85rem] mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-6">Acesso Restrito</h2>
            <form onSubmit={handlePasswordSubmit} className="flex gap-4 justify-center">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Digite a senha"
                className="border border-gray-300 p-2 rounded-lg"
              />
              <button type="submit" className="bg-[#FFE600] px-6 py-2 rounded-lg font-bold">Entrar</button>
            </form>
          </div>
        </section>
      ) : (
        <section id="structure" className="min-h-screen flex flex-col justify-center py-12 bg-white overflow-hidden">
          <div className="max-w-[85rem] mx-auto px-6">
            <div className="mb-12 max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight mb-3">Evolução da Estrutura</h2>
              <p className="text-gray-500 text-base">
                Implantação de GenAI: Ganho de performance e redução estratégica de 14 posições operacionais.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">
              
              {/* AS-IS (Compact & Muted) */}
              <div className="w-full lg:w-[30%] bg-gray-50 rounded-[32px] p-10 border border-gray-200 flex flex-col relative">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <History className="w-20 h-20 text-gray-800" />
                </div>
                
                <div className="mb-10">
                  <div className="inline-block px-4 py-1.5 bg-gray-200 text-gray-600 text-[11px] font-bold uppercase tracking-widest rounded-full mb-3">
                    As Is
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Cenário Legado</h3>
                  <p className="text-sm text-gray-500 mt-3">Estrutura com 34 posições (auxiliares e REPs II), alta dependência operacional.</p>
                </div>

                {/* Compact Tree */}
                <div className="flex flex-col items-center w-full mt-6 opacity-70">
                  <div className="bg-white border border-gray-300 rounded-lg py-3 px-6 text-xs font-bold text-gray-600 w-48 text-center shadow-sm">
                    Ana (Pós TTE)
                  </div>
                  <div className="w-px h-6 bg-gray-300" />
                  <div className="bg-white border border-gray-300 rounded-lg py-3 px-6 w-48 text-center shadow-sm">
                    <div className="text-xs font-bold text-gray-600">Elias (Monitoring)</div>
                    <div className="text-[10px] text-gray-500 mt-1.5">4 / 38</div>
                  </div>
                  <div className="w-px h-6 bg-gray-300" />
                  <div className="w-56 h-px bg-gray-300" />
                  <div className="flex justify-between w-56">
                    <div className="w-px h-6 bg-gray-300" />
                    <div className="w-px h-6 bg-gray-300" />
                    <div className="w-px h-6 bg-gray-300" />
                    <div className="w-px h-6 bg-gray-300" />
                  </div>
                  <div className="grid grid-cols-4 gap-3 w-full mt-2">
                    <div className="bg-white border border-gray-300 rounded-md py-3 text-center shadow-sm">
                      <div className="text-[10px] font-bold text-gray-700">Lesllyê</div>
                      <div className="text-[10px] text-gray-500 mt-1">18/18</div>
                    </div>
                    <div className="bg-white border border-gray-300 rounded-md py-3 text-center shadow-sm">
                      <div className="text-[10px] font-bold text-gray-700">Ailton</div>
                    </div>
                    <div className="bg-white border border-gray-300 rounded-md py-3 text-center shadow-sm">
                      <div className="text-[10px] font-bold text-gray-700">Deise</div>
                    </div>
                    <div className="bg-white border border-gray-300 rounded-md py-3 text-center shadow-sm">
                      <div className="text-[10px] font-bold text-gray-700">Denise</div>
                      <div className="text-[10px] text-gray-500 mt-1">16/16</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Transition Arrow (Visible on Desktop) */}
              <div className="hidden lg:flex flex-col items-center justify-center self-center px-2">
                <div className="bg-[#FFE600]/20 text-[#FFE600] rounded-full p-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </div>
              </div>

              {/* TO-BE (Detailed & Vibrant) */}
              <div className="w-full lg:w-[65%] bg-[#F5F5F5] rounded-[32px] p-8 md:p-12 overflow-hidden shadow-xl border-2 border-[#FFE600] relative">
                <div className="mb-10 text-center">
                  <div className="inline-block px-4 py-1.5 bg-[#FFE600] text-black text-[10px] font-bold uppercase tracking-widest rounded-full mb-3">
                    To Be 2026
                  </div>
                  <h3 className="text-2xl font-bold text-black">Nova Estrutura Otimizada</h3>
                </div>

                <div className="w-full overflow-x-auto custom-scrollbar pb-6">
                  <div className="min-w-[700px] flex flex-col items-center">
                    {/* Level 1: Ana */}
                    <div className="relative flex flex-col items-center">
                      <div className="bg-white p-4 rounded-2xl shadow-md border-2 border-[#FFE600] flex items-center gap-4 w-72 z-10">
                        <div className="relative">
                          <img 
                            src="/ana_photo.png" 
                            alt="Ana Montagnolli" 
                            className="w-16 h-16 rounded-full object-cover ml-[9px]" 
                            referrerPolicy="no-referrer" 
                          />
                        </div>
                        <div>
                          <div className="font-bold text-sm text-center w-[141.753px]">Ana Montagnolli</div>
                          <div className="text-[10px] text-gray-500 uppercase font-medium text-center">
                            Control Tower<br />Pós TTE
                          </div>
                        </div>
                      </div>
                      <div className="w-px h-10 bg-gray-300" />
                    </div>

                    {/* Level 2: Elias */}
                    <div className="relative flex flex-col items-center w-full">
                      <div className="bg-white p-4 rounded-2xl shadow-md border-2 border-[#FFE600] flex items-center gap-4 w-72 z-10">
                        <img 
                          src="/elias_photo.png" 
                          alt="Elias" 
                          className="w-12 h-12 rounded-full object-cover border-2 border-[#FFE600] ml-[17px]" 
                          referrerPolicy="no-referrer" 
                        />
                        <div>
                          <div className="font-bold text-sm text-center w-[172.753px]">Elias Leandrinho</div>
                          <div className="text-[10px] text-gray-500 uppercase font-medium text-center">
                            Control Tower<br />Monitoring LM
                          </div>
                        </div>
                      </div>
                      {/* Horizontal Line Connector */}
                      <div className="w-px h-10 bg-gray-300" />
                      <div className="w-[calc(75%+12px)] h-px bg-gray-300" />
                    </div>

                    {/* Level 3: Team Leaders & Assistants */}
                    <div className="grid grid-cols-4 gap-4 w-full">
                      {/* Lesllye */}
                      <div className="flex flex-col items-center">
                        <div className="w-px h-6 bg-gray-300" />
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-black/5 flex flex-col items-center text-center w-full z-10 hover:shadow-md transition-shadow">
                          <img src="/lesllye_photo.png" alt="Lesllyê" className="w-12 h-12 rounded-full mb-3 object-cover" referrerPolicy="no-referrer" />
                          <div className="font-bold text-sm">Lesllyê</div>
                          <div className="text-[10px] text-gray-400 uppercase mb-3">Team Leader</div>
                          <div className="w-full pt-3 border-t border-gray-100 flex justify-center text-[11px] font-bold">
                            <span className="text-blue-600">10 OPS II</span>
                          </div>
                        </div>
                      </div>

                      {/* Ailton */}
                      <div className="flex flex-col items-center">
                        <div className="w-px h-6 bg-gray-300" />
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-black/5 flex flex-col items-center text-center w-full z-10 hover:shadow-md transition-shadow">
                          <img src="/ailton_photo.png" alt="Ailton" className="w-12 h-12 rounded-full mb-3 object-cover" referrerPolicy="no-referrer" />
                          <div className="font-bold text-sm">Ailton</div>
                          <div className="text-[10px] text-gray-400 uppercase">Assistente</div>
                        </div>
                      </div>

                      {/* Deise */}
                      <div className="flex flex-col items-center">
                        <div className="w-px h-6 bg-gray-300" />
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-black/5 flex flex-col items-center text-center w-full z-10 hover:shadow-md transition-shadow">
                          <img src="/deise_photo.png" alt="Deise" className="w-12 h-12 rounded-full mb-3 object-cover" referrerPolicy="no-referrer" />
                          <div className="font-bold text-sm">Deise</div>
                          <div className="text-[10px] text-gray-400 uppercase">Assistente</div>
                        </div>
                      </div>

                      {/* Denise */}
                      <div className="flex flex-col items-center">
                        <div className="w-px h-6 bg-gray-300" />
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-black/5 flex flex-col items-center text-center w-full z-10 hover:shadow-md transition-shadow">
                          <img src="/denise_photo.png" alt="Denise" className="w-12 h-12 rounded-full mb-3 object-cover" referrerPolicy="no-referrer" />
                          <div className="font-bold text-sm">Denise</div>
                          <div className="text-[10px] text-gray-400 uppercase mb-3">Team Leader</div>
                          <div className="w-full pt-3 border-t border-gray-100 flex justify-center text-[11px] font-bold">
                            <span className="text-blue-600">10 OPS II</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* Section 5: Roles & Responsibilities */}
      {isStructureVisible && (
        <section id="roles" className="min-h-screen flex flex-col justify-center py-12 bg-[#141414] text-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight mb-3">Definição de Papéis</h2>
              <p className="text-gray-400 text-sm">Responsabilidades claras para uma execução impecável.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { 
                  role: "Coordenador", 
                  tasks: [
                    "Garante rotina de visibilidade de execução e SLAs.",
                    "Coordena e escala o atendimento com stakeholders em crises de largas escalas.",
                    "Aciona áreas envolvidas para resolução de problemas, alinhamentos e oportunidades."
                  ]
                },
                { 
                  role: "Team Leader", 
                  tasks: [
                    "Garante aderência às escalas e reporta a visibilidade das execuções.",
                    "Automatiza rotinas e desdobra informações e feedbacks com a equipe.",
                    "Valida e aplica treinamentos focados em gargalos e oportunidades."
                  ]
                },
                { 
                  role: "Assistentes", 
                  tasks: [
                    "Cria, executa e alimenta reports para o controle do monitoramento.",
                    "Realiza análises e garante visibilidade de oportunidades.",
                    "Valida dados e atua com a equipe técnica na melhoria das ferramentas."
                  ]
                },
                { 
                  role: "Ops II", 
                  tasks: [
                    "Monitora rotas, atende ocorrências e traciona oportunidades com MLPs.",
                    "Realiza post mortem, cobrando ações sobre os principais ofensores.",
                    "Levanta oportunidades operacionais e ajuda a identificar melhorias sistêmicas."
                  ]
                }
              ].map((item, idx) => (
                <div key={idx} className={`p-10 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors ${idx >= 2 ? 'mt-[-20px]' : ''}`}>
                  <h3 className="text-2xl font-bold text-[#FFE600] mb-8 flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#FFE600] rounded-full" />
                    {item.role}
                  </h3>
                  <ul className="space-y-4">
                    {item.tasks.map((task, tIdx) => (
                      <li key={tIdx} className="flex gap-4 text-gray-400 text-sm leading-relaxed">
                        <div className="mt-1.5 w-1.5 h-1.5 bg-white/20 rounded-full shrink-0" />
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 4: Case Center LM */}
      <section id="case-center" className="bg-[#F5F5F5]">
        {/* Case Center Hero */}
        <div className="relative h-screen flex items-center overflow-hidden">
          <img 
            src="/capa_case_center.png" 
            alt="Case Center LM Cover" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <img src="/mercado_livre.png" alt="Mercado Livre Logo" className="absolute top-6 right-6 z-20 w-[100px] h-auto mix-blend-screen contrast-[200%] brightness-125" referrerPolicy="no-referrer" />
          <div className="relative z-10 max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#FFE600] text-black text-[10px] font-bold uppercase tracking-widest rounded-full mb-6">
                Envios
              </span>
              <h2 className="text-5xl font-bold text-white tracking-tighter">
                Case Center <span className="text-[#FFE600]">LM</span>
              </h2>
            </motion.div>
          </div>
        </div>

        {/* TOC Evolution: Manual to AI */}
        <div className="min-h-screen flex flex-col justify-center py-12 max-w-6xl mx-auto px-6">
          <div className="mb-12">
            <h3 className="text-2xl font-bold tracking-tight mb-3">
              TOC (Control Tower) - Evolução da Gestão
            </h3>
            <p className="text-gray-500 max-w-3xl text-sm">
              Saindo de uma gestão manual reativa com REPs para uma gestão automática e proativa através de AI.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* De onde viemos */}
            <div className="bg-white p-8 rounded-[32px] border border-black/5 shadow-sm">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 text-center">De onde viemos (2023-2024)</div>
              <h4 className="text-xl font-bold mb-6 text-center">Gestão Manual "TOC Logistics"</h4>
              <div className="space-y-4 mb-8">
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
                  <div className="relative group">
                    <img 
                      src="/feed_casos_legacy.png" 
                      alt="Feed de casos Legacy" 
                      className="w-full h-auto object-contain rounded-lg opacity-100 transition-all shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/5 rounded-lg">
                      <span className="text-[10px] font-bold text-white bg-black/40 px-2 py-1 rounded backdrop-blur-sm">Legacy System</span>
                    </div>
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-2 mt-8 text-center">Gestão Automática vía BOTs</h4>
                <div className="p-4 bg-white rounded-xl overflow-hidden">
                  <img 
                    src="/gestao_via_bots.png" 
                    alt="Gestão via BOTs" 
                    className="w-full h-auto object-contain mix-blend-mode-multiply"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="space-y-3 cursor-default">
                <div className="flex items-center gap-3 text-sm text-gray-600 hover:text-black hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-300 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  ~62 Reps MELI
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 hover:text-black hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-300 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  Gestão reativa de incidentes
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 hover:text-black hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-300 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  65% Gestão automática
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 hover:text-black hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-300 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  Custo por 1k casos: ~U$135
                </div>
              </div>
            </div>

            {/* Onde estamos */}
            <div className="bg-white p-8 rounded-[32px] border-2 border-[#FFE600] shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#FFE600] text-black text-[10px] font-bold px-4 py-1 rounded-bl-xl">ATUAL</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 text-center">Onde estamos (2025-2026)</div>
              <h4 className="text-xl font-bold mb-6">Gestão Manual (em CX One)</h4>
              <div className="mb-8">
                <img src="/gestao_cx.png" alt="Gestão CX" className="w-full h-auto rounded-2xl" referrerPolicy="no-referrer" />
              </div>
              <h4 className="text-xl font-bold mb-2 mt-8 text-center">Gestão Automática vía BOTs</h4>
              <div className="p-4 bg-white rounded-xl overflow-hidden mb-8">
                <img 
                  src="/gestao_via_bots.png" 
                  alt="Gestão via BOTs" 
                  className="w-full h-auto object-contain mix-blend-mode-multiply"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-3 cursor-default">
                <div className="flex items-center gap-3 text-sm text-gray-600 hover:text-black hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-300 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  ~34 Reps MELI → para atender BA e BC somente de forma automática
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 hover:text-black hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-300 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  Gestão reativa de um incidente
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 hover:text-black hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-300 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  82% gestão automática
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 hover:text-black hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-300 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  Custo por 1k casos: ~97 USD
                </div>
              </div>
            </div>

            {/* Para onde vamos */}
            <div className="bg-[#141414] p-8 rounded-[32px] text-white shadow-2xl">
              <div className="text-xs font-bold text-[#dcd07f] uppercase tracking-widest mb-4 text-center">Para onde vamos (H2 2026)</div>
              <h4 className="text-xl font-bold mb-6 text-[#FFE600]">Decisões Automáticas com GenAI</h4>
              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-white/10 rounded-lg text-[#FFE600]">
                    <Bot size={20} />
                  </div>
                  <div className="text-sm">GenAI toma decisões em tempo real</div>
                </div>
                <div className="mt-4 mb-4">
                  <img src="/GenAI_app_driver_2.png" alt="GenAI App Driver" className="w-full h-auto rounded-2xl" referrerPolicy="no-referrer" />
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-white/10 rounded-lg text-[#FFE600]">
                    <MessageSquare size={20} />
                  </div>
                  <div className="text-sm">Copiloto Driver (Agente com AI)</div>
                </div>
                <div className="mt-4 mb-4">
                  <img src="/contactar.png" alt="Contactar" className="w-full h-auto rounded-2xl" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="space-y-3 cursor-default">
                <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-white hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-500 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  REPs reduzidos ao mínimo
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-white hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-500 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  Gestão Proativa (H2'26)
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-[#FFE600] hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-500 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  {">"}95% Gestão automática
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-white hover:font-bold transition-all group/line">
                  <div className="w-1.5 h-1.5 bg-gray-500 group-hover/line:bg-[#FFE600] rounded-full transition-all" />
                  Custo por 1k casos: ~U$50
                </div>
              </div>
            </div>
          </div>
        </div>



        {/* Deliverables 2025 Chart Section */}
        <div className="min-h-screen flex flex-col justify-center py-12 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12 text-center">
              <h3 className="text-2xl font-bold tracking-tight mb-3">Entregáveis TOC 2025</h3>
              <p className="text-gray-500 text-sm">Implementações e melhorias de processos com foco em produtividade.</p>
            </div>

            <div className="bg-gray-50 rounded-[40px] p-8 md:p-16 border border-black/5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="p-4 bg-[#FFE600] rounded-2xl h-fit">
                      <Zap size={24} className="text-black" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Incentivo à Performance</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">Modelo meritocrático alinhado aos indicadores, com foco em performance individual e do time.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="p-4 bg-black rounded-2xl h-fit">
                      <BarChart3 size={24} className="text-[#FFE600]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Eficiência de Processos</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">Melhorias baseadas em dados históricos, garantindo maior assertividade nas tratativas.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="p-4 bg-blue-600 rounded-2xl h-fit">
                      <TrendingUp size={24} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Impacto no Resultado</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">Maior produtividade e eficiência do tempo, com evolução consistente dos indicadores.</p>
                    </div>
                  </div>
                </div>

                <div className="relative lg:scale-110 lg:z-10">
                  <div className="bg-white p-8 rounded-[40px] shadow-2xl border border-black/5">
                    <div className="mb-6">
                      <div className="grid grid-cols-3 items-start px-4">
                        <div className="text-center -ml-20">
                          <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">PROD REP</div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="text-[30px] font-bold text-blue-600 leading-none">36</div>
                            <div className="flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                              <TrendingUp size={10} className="text-green-600" />
                              <span className="text-[9px] font-bold text-green-600 whitespace-nowrap">Target 20,7</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">DELIVERED%</div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="text-[30px] font-bold text-red-600 leading-none">15,6%</div>
                            <div className="flex items-center gap-1 bg-red-50 px-2 py-0.5 rounded-full border border-red-100">
                              <TrendingDown size={10} className="text-red-600" />
                              <span className="text-[9px] font-bold text-red-600 whitespace-nowrap">Target 16,1%</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-center -mr-20">
                          <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">APORTE</div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="text-[30px] font-bold text-green-600 leading-none">0,26%</div>
                            <div className="flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                              <TrendingUp size={10} className="text-green-600" />
                              <span className="text-[9px] font-bold text-green-600 whitespace-nowrap">Target 0,22%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Real Chart using Recharts */}
                    <div className="h-64 mt-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            interval={0}
                            padding={{ left: 10, right: 10 }}
                            tick={(props: any) => {
                              const { x, y, payload } = props;
                              const isOut = payload.value === "Out";
                              return (
                                <g transform={`translate(${x},${y})`}>
                                  {isOut && (
                                    <rect 
                                      x={-12} 
                                      y={4} 
                                      width={24} 
                                      height={14} 
                                      rx={7} 
                                      fill="#141414" 
                                    />
                                  )}
                                  <text 
                                    x={0} 
                                    y={15} 
                                    textAnchor="middle" 
                                    fill={isOut ? "#FFE600" : "#999"} 
                                    fontSize={isOut ? 8 : 7} 
                                    fontWeight="bold"
                                  >
                                    {payload.value}
                                  </text>
                                </g>
                              );
                            }} 
                          />
                          <YAxis 
                            yAxisId="left" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 9, fill: '#999' }} 
                            domain={[0, 70]}
                            hide
                          />
                          <YAxis 
                            yAxisId="right" 
                            orientation="right" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 9, fill: '#999' }} 
                            domain={[0, 1.08]}
                            hide
                          />
                          <Tooltip 
                            content={({ active, payload, label }) => {
                              if (active && payload && payload.length) {
                                return (
                                  <div className="bg-white p-4 rounded-2xl shadow-2xl border border-black/5 text-xs">
                                    <p className="font-bold mb-2 text-gray-900">{label}</p>
                                    {label === "Out" && (
                                      <p className="text-blue-600 font-bold mb-2 bg-blue-50 p-2 rounded-lg">
                                        🚀 Inicio GenAI 13/10
                                      </p>
                                    )}
                                    {payload.map((entry: any, index: number) => (
                                      <div key={index} className="flex items-center gap-2 mb-1">
                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                                        <span className="text-gray-500">{entry.name}:</span>
                                        <span className="font-bold text-gray-900">
                                          {entry.value}{entry.name.includes('%') ? '%' : ''}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <AnyReferenceArea 
                            x1="Out" 
                            x2="Dez" 
                            fill="#2563eb" 
                            fillOpacity={0.05} 
                            stroke="none"
                          />
                          <ReferenceLine 
                            x="Out" 
                            stroke="#FFE600" 
                            strokeDasharray="3 3" 
                            strokeWidth={2}
                            label={{ 
                              value: 'GenAI', 
                              position: 'top', 
                              fill: '#141414', 
                              fontSize: 10, 
                              fontWeight: 'bold',
                              background: { fill: '#FFE600', padding: 4, rx: 4 }
                            }} 
                          />
                          <Legend 
                            verticalAlign="bottom" 
                            align="center" 
                            iconType="circle" 
                            wrapperStyle={{ fontSize: '10px', paddingTop: '20px', fontWeight: 'bold' }} 
                          />
                          <Line 
                            yAxisId="left" 
                            type="monotone" 
                            dataKey="produtividade" 
                            name="Produtividade" 
                            stroke="#2563eb" 
                            strokeWidth={3} 
                            dot={{ r: 4, fill: '#2563eb', strokeWidth: 0 }} 
                            activeDot={{ r: 6, strokeWidth: 0 }} 
                          />
                          <Line 
                            yAxisId="left" 
                            type="monotone" 
                            dataKey="delivered" 
                            name="Delivered %" 
                            stroke="#ef4444" 
                            strokeWidth={2} 
                            dot={{ r: 3, fill: '#ef4444', strokeWidth: 0 }} 
                          />
                          <Line 
                            yAxisId="right" 
                            type="monotone" 
                            dataKey="aporte" 
                            name="Aporte DS %" 
                            stroke="#10b981" 
                            strokeWidth={3} 
                            dot={{ r: 5, fill: '#10b981', strokeWidth: 0 }} 
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <p className="text-[11px] text-blue-800 leading-relaxed italic">
                        "A implementação da GenAI em Out/25 impactou Delivered% via aumento do denominador, mas elevou o Aporte de 0.20% para 0.26% em DEZ, comprovando a eficácia da ferramenta."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Future Plan 2026 Roadmap */}
        <div className="min-h-screen flex flex-col justify-center py-12 bg-[#141414] text-white overflow-hidden">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-3">
                <h3 className="text-3xl font-bold tracking-tighter">Plano APORTE 2026</h3>
                <div className="h-px flex-grow bg-white/10" />
              </div>
              <p className="text-gray-400 text-sm mt-[-8px]">Projetos futuros e metas trimestrais para consolidação da AI.</p>
            </div>

            {/* Waterfall Chart */}
            <div className="mb-20 bg-white/5 border border-white/10 p-10 rounded-[40px] h-[270px] mt-[-35px]">
              <div className="h-[233.994px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={waterfallData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }} style={{ paddingLeft: '0px', marginLeft: '0px', marginTop: '-40px' }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={(props: any) => {
                        const { x, y, payload } = props;
                        return (
                          <g transform={`translate(${x},${y})`}>
                            <text 
                              x={0} 
                              y={20} 
                              textAnchor="middle" 
                              fill="#666" 
                              fontSize={12} 
                              fontWeight="bold"
                            >
                              {payload.value}
                            </text>
                          </g>
                        );
                      }} 
                    />
                    <YAxis hide domain={[0, 1.1]} />
                    <Tooltip 
                      cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-[#141414] border border-white/10 p-3 rounded-xl shadow-2xl">
                              <p className="text-[#FFE600] font-bold text-sm mb-1">{data.name}</p>
                              <p className="text-white font-bold text-lg">{data.total}</p>
                              {data.diff && <p className="text-gray-400 text-xs">{data.diff}</p>}
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="value" radius={[6, 6, 6, 6]}>
                      {waterfallData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                      <LabelList 
                        dataKey="total" 
                        position="top" 
                        content={(props: any) => {
                          const { x, y, width, value, index } = props;
                          const isTarget = waterfallData[index].name === "Target FY26";
                          return (
                            <text 
                              x={x + width / 2} 
                              y={y - 10} 
                              fill={isTarget ? "#FFE600" : "#fff"} 
                              textAnchor="middle" 
                              fontSize={isTarget ? 24 : 14} 
                              fontWeight="bold"
                            >
                              {value}
                            </text>
                          );
                        }}
                      />
                      <LabelList 
                        dataKey="diff" 
                        position="center" 
                        fill="#141414" 
                        fontSize={11} 
                        fontWeight="bold"
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { q: "Q1", title: "Más Gestión", items: [
                  { text: "GenAI Decisão: Buyer Absent / Business Closed", month: "feb" },
                  { text: "Address Tool para Reps Meli", month: "mar" },
                  { text: "Melhoras Comm. Auto", month: "mar" }
                ] },
                { q: "Q2", title: "Más Adherencia", items: [
                  { text: "GenAI: Bad Address Decision", month: "abr" },
                  { text: "Sust. Univ. Gestionable", month: "may" },
                  { text: "Copiloto Driver", month: "jun" },
                  { text: "Incentivos a Driver x reintentos", month: "jun" }
                ] },
                { q: "Q3", title: "Más proactividad", items: [
                  { text: "Copilot proactivo: Alertas Monitoring", month: "oct" },
                  { text: "Variables Preferencias Buyers", month: "oct" },
                  { text: "Interlocutor AI Comms", month: "oct" }
                ] },
                { q: "Q4", title: "Consolidación", items: [
                  { text: "Agente TOC-AI: Resolução Complexos", month: "nov" },
                  { text: "Esperamos efecto **Peak Season** mayor incoming de caso" }
                ] },
              ].map((quarter, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white/5 border border-white/10 p-8 rounded-[32px] hover:bg-white/[0.08] transition-colors group mt-[-60px]"
                  style={{ height: (idx === 0 || idx === 1) ? '345.515px' : undefined }}
                >
                  <div className="text-[#FFE600] font-bold text-4xl mb-2">{quarter.q}</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">{quarter.title}</div>
                  <ul className="space-y-4">
                    {quarter.items.map((item, i) => {
                      const renderText = (text: string) => {
                        const parts = text.split(/(\*\*.*?\*\*)/g);
                        return parts.map((part, j) => {
                          if (part.startsWith("**") && part.endsWith("**")) {
                            return <strong key={j} className="text-white">{part.slice(2, -2)}</strong>;
                          }
                          return part;
                        });
                      };
                      return (
                        <li key={i} className="flex gap-3 text-sm text-gray-400 group-hover:text-white transition-colors">
                          <div className="flex flex-col items-center shrink-0 gap-1 mt-1">
                            <ArrowUpRight size={14} className="text-[#FFE600]" />
                            {item.month && (
                              <span className="px-1.5 py-0.5 bg-white/10 text-white text-[9px] font-bold uppercase tracking-wider rounded-md">
                                {item.month}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-col gap-1">
                            <span>{renderText(item.text)}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              ))}
            </div>

            <div className="mt-[10px] p-8 bg-[#FFE600] rounded-[32px] text-black h-[210.129px]">
              <div className="flex flex-col md:flex-row gap-8 items-center mt-[-27px]">
                <div className="p-6 bg-black rounded-2xl text-[#FFE600]">
                  <AlertTriangle size={40} />
                </div>
                <div>
                  <h4 className="text-2xl font-bold mb-2">APORTE de 0,89% - Meta FY26</h4>
                  <p className="text-sm font-medium opacity-80 leading-relaxed">
                    Os projetos de TI previstos para 2026 exigem acompanhamento rigoroso, pois impactam diretamente o Target de aporte. No entanto, ainda foi detalhado como esses projetos irão garantir, de fato, a entrega do resultado esperado em 2026 — o que representa um ponto crítico a ser esclarecido com urgência para assegurarmos o atingimento da meta.
                    <br /><br />
                    Além disso, é fundamental mapear e desenvolver oportunidades adicionais, fora do escopo de TI, que também possam contribuir para o resultado de aporte.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: DEVOS (Control Tower) */}
      <section id="devos" className="bg-white">
        {/* DEVOS Hero */}
        <div className="relative h-screen flex items-center overflow-hidden">
          <img 
            src="/capa_devos_01.png" 
            alt="Monitoramento DEVOS Cover" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
          <img src="/mercado_livre.png" alt="Mercado Livre Logo" className="absolute top-6 right-6 z-20 w-[100px] h-auto mix-blend-screen contrast-[200%] brightness-125" referrerPolicy="no-referrer" />
          <div className="relative z-10 max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#FFE600] text-black text-[10px] font-bold uppercase tracking-widest rounded-full mb-6">
                Envios
              </span>
              <h2 className="text-5xl font-bold text-white tracking-tighter">
                Monitoramento <span className="text-[#FFE600]">DEVOS</span>
              </h2>
            </motion.div>
          </div>
        </div>

        {/* DEVOS Evolution */}
        <div className="min-h-screen flex flex-col justify-center py-12 max-w-[85rem] mx-auto px-6">
          <div className="mb-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
              DEVOS (Control Tower) saindo de uma gestão MLP para uma gestão centralizada com tecnologia e acompanhamento gerencial
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* De onde viemos */}
            <div className="bg-gray-50 p-10 rounded-[40px] border border-gray-200 mt-[-40px]">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 text-center">De onde viemos ({'<<'} OUT 2025)</div>
              <h4 className="text-[17px] font-bold mb-8 text-center mt-[30px]">Gestão manual das paradas em rotas</h4>
              
              <div className="space-y-6">
                <img src="/devos_manual.png" alt="Manual Management" className="w-full rounded-2xl shadow-sm border border-gray-100 mt-[50px] h-[136.463px] object-cover" referrerPolicy="no-referrer" />
                <h4 className="text-[17px] font-bold text-center mt-[70px]">Acompanhamento post mortem por email</h4>
                <img src="/devos_postmortem.png" alt="Post Mortem Management" className="w-full rounded-2xl shadow-sm border border-gray-100 mt-[64px] h-[131.207px] object-cover" referrerPolicy="no-referrer" />
                
                <ul className="space-y-4 ml-0 pl-[9px] mt-[60px]">
                  {[
                    "Indisponibilidade de um time dedicado ao monitoramento",
                    "Sem reversão ou contato com buyer",
                    "Falta de acompanhamento gerencial"
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-500">
                      <div className="mt-1.5 w-1.5 h-1.5 bg-gray-300 rounded-full shrink-0" />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Onde estamos */}
            <div className="bg-white p-10 rounded-[40px] border-2 border-[#FFE600] shadow-xl relative mt-[-40px]">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFE600] text-black text-[10px] font-bold px-6 py-2 rounded-full shadow-lg">
                ESTRATÉGIA ATUAL
              </div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 text-center">Onde estamos ({'>>'} OUT 2025-2026)</div>
              <h4 className="text-[17px] font-bold mb-8">Gestão manual (Sheets, Bandeja e looker)</h4>
              
              <div className="space-y-6">
                <img src="/devos_bandeja.png" alt="Bandeja Management" className="w-full rounded-xl shadow-sm" referrerPolicy="no-referrer" />
                <h4 className="text-[17px] font-bold text-center">Gestão proativa com validações para o sucesso da coleta</h4>
                <img src="/devos_proativa.png" alt="Proactive Management" className="w-full rounded-xl shadow-sm" referrerPolicy="no-referrer" />
                
                <ul className="space-y-4">
                  {[
                    "Time dedicado ao monitoramento",
                    "Aporte ao PS com o monitoramento",
                    "Visão gerencial para tracionamento de oportunidades"
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-800 font-medium">
                      <div className="mt-1.5 w-1.5 h-1.5 bg-[#FFE600] rounded-full shrink-0" />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Para onde queremos ir */}
            <div className="bg-[#141414] p-10 rounded-[40px] text-white shadow-2xl mt-[-40px] pl-[41px]">
              <div className="text-xs font-bold text-[#b6be98] uppercase tracking-widest mb-6 text-center">Para onde queremos ir (2026)</div>
              <h4 className="text-[17px] font-bold mb-8 text-[#FFE600] text-center">Desacople para reversão das ocorrências</h4>
              
              <div className="space-y-6">
                <img src="/devos_desacople.png" alt="Desacople Management System" className="w-full rounded-2xl border border-white/10 shadow-2xl" referrerPolicy="no-referrer" />
                <h4 className="text-[17px] font-bold text-[#FFE600] text-center">Contato o buyer automático e personalizado</h4>
                
                <div className="flex justify-center">
                  <img 
                    src="/devos_contato.png" 
                    alt="Contato Buyer" 
                    className="w-full h-auto object-contain rounded-2xl border border-white/10 shadow-2xl mt-[20px] pl-[1px]" 
                    referrerPolicy="no-referrer" 
                  />
                </div>
                
                <ul className="space-y-4">
                  {[
                    "Inteligência com propostas de rotas para reversão",
                    "Proativo automático com o buyer para mitigar insucessos",
                    "Chat dedicado para reversões do monitoramento"
                  ].map((text, i) => (
                    <li key={i} className={`flex items-start gap-3 text-sm text-gray-300 ${i === 0 ? 'mt-[60px] pl-[1px]' : ''}`}>
                      <div className="mt-1.5 w-1.5 h-1.5 bg-[#FFE600] rounded-full shrink-0" />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* DEVOS Management Tracking */}
        <div className="min-h-screen flex flex-col justify-center py-12 bg-[#F5F5F5]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <h3 className="text-3xl font-bold tracking-tight mb-3">DEVOS (Control Tower) Acompanhamento gerencial</h3>
              <p className="text-gray-500 max-w-3xl text-base">
                Ganho de PS desde o início de Monitoring DEVOS. Queda de FEV devido GAP em routing recuperado em MAR.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Stats & Line Chart */}
              <div className="lg:col-span-7 space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                  {[
                    { label: "SHIPMENTS", value: "6.538" },
                    { label: "ROTAS", value: "4.177" },
                    { label: "COLETADOS", value: "5.389" },
                    { label: "FALHAS", value: "1149" },
                    { label: "% PS", value: "82,43%", highlight: true },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-4 rounded-xl border border-black/5 text-center">
                      <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</div>
                      <div className={`text-lg font-bold ${stat.highlight ? 'text-blue-600' : 'text-black'}`}>{stat.value}</div>
                    </div>
                  ))}
                </div>

                {/* Main Line Chart */}
                <div className="bg-white p-8 rounded-[32px] border border-black/5 shadow-sm">
                  <div className="flex justify-between items-center mb-8">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">PICKUP SUCCESS</h4>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={[
                        { name: "out. de 2025", value: 58.2 },
                        { name: "nov. de 2025", value: 73.2 },
                        { name: "dez. de 2025", value: 80.8 },
                        { name: "jan. de 2026", value: 86.4 },
                        { name: "fev. de 2026", value: 79.7 },
                        { name: "mar. de 2026", value: 88.2 },
                      ]} margin={{ top: 40, right: 30, left: 30, bottom: 50 }}>
                        <defs>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 10, fill: '#999' }} 
                          interval={0} 
                          angle={-45} 
                          textAnchor="end" 
                          height={60}
                          padding={{ left: 20, right: 20 }}
                        />
                        <YAxis hide domain={[0, 100]} />
                        <Tooltip />
                        <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)">
                          <LabelList dataKey="value" position="top" fill="#2563eb" fontSize={10} formatter={(value: number) => `${value}%`} />
                        </Area>
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Pie Chart & Insights */}
              <div className="lg:col-span-5 space-y-8">
                <div className="bg-white p-10 rounded-[32px] border border-black/5 shadow-sm h-full flex flex-col">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-8 text-center">CULPABILIDADE - 2026</h4>
                  
                  <div className="flex-grow flex items-center justify-center relative">
                    <div className="w-full h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        {(() => {
                          const data = [
                            { name: 'Buyer', value: 310 },
                            { name: 'Driver', value: 165 },
                            { name: 'Routing', value: 93 },
                            { name: 'Produto IT Routing', value: 70 },
                            { name: 'Operação', value: 42 },
                            { name: 'Erro QR Code', value: 5 },
                            { name: 'Meli', value: 3 },
                          ];
                          return (
                            <BarChart data={data} layout="vertical" margin={{ left: 50, right: 30 }}>
                              <XAxis type="number" hide />
                              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={(props: any) => {
                                const { x, y, payload, textAnchor } = props;
                                return (
                                  <text 
                                    x={x}
                                    y={y}
                                    textAnchor={textAnchor}
                                    fill={payload.value === 'Buyer' ? 'red' : 'black'}
                                    fontWeight={payload.value === 'Buyer' ? 'bold' : 'normal'}
                                    fontSize={10}
                                  >
                                    {payload.value}
                                  </text>
                                );
                              }} width={120} />
                              <Tooltip />
                              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                                {data.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.name === 'Buyer' ? '#1d4ed8' : '#2563eb'} />
                                ))}
                                <LabelList dataKey="value" position="right" style={{ fontSize: '10px', fontWeight: 'bold' }} />
                              </Bar>
                            </BarChart>
                          );
                        })()}
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-blue-100 rounded-2xl border-2 border-blue-400 shadow-md">
                    <div className="flex gap-4">
                      <div className="p-2 bg-blue-600 rounded-lg h-fit text-white">
                        <Target size={20} />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm mb-2 text-blue-900">Deep em oportunidades Buyer</h5>
                        <p className="text-xs text-blue-800 leading-relaxed">
                          Necessidade de tracionamento com IT (agendas de buyers com janelas para condomínios, melhoria no processo de cancelamento da coleta).
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Monitoring LM */}
      <section id="monitoring-lm" className="bg-white">
        {/* Monitoring LM Hero */}
        <div className="relative h-screen flex items-center overflow-hidden">
          <img 
            src="/monitoring_LM_capa.png" 
            alt="Monitoramento LM Cover" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
          <img src="/mercado_livre.png" alt="Mercado Livre Logo" className="absolute top-6 right-6 z-20 w-[100px] h-auto mix-blend-screen contrast-[200%] brightness-125" referrerPolicy="no-referrer" />
          <div className="relative z-10 max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#FFE600] text-black text-[10px] font-bold uppercase tracking-widest rounded-full mb-6">
                Envios
              </span>
              <h2 className="text-5xl font-bold text-white tracking-tighter">
                Monitoramento <span className="text-[#FFE600]">LM</span>
              </h2>
            </motion.div>
          </div>
        </div>

        <div className="min-h-screen flex flex-col justify-center py-12 max-w-6xl mx-auto px-6">
          {/* Evolution: De onde viemos vs Onde estamos */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Past */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="p-10 bg-gray-50 border border-gray-200 rounded-3xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-black uppercase">De onde viemos</h3>
                  <p className="text-sm text-gray-400 uppercase tracking-widest">MAI {" >> "} OUT - 2025</p>
                </div>
              </div>
              
              <div className="space-y-6 mb-10">
                <div className="pl-[1px]">
                  <p className="text-xs font-bold text-gray-400 mb-2">
                    <span className="uppercase">Monitoramento manual</span>
                    <br />
                    <span className="font-normal">Base Scraper</span>
                  </p>
                  <img 
                    src="/monitorinLM_scraper.png" 
                    alt="Scraper & Sheets" 
                    className="w-[508.381px] h-[228.352px] object-cover object-top rounded-2xl border border-gray-100 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-400 mb-2">
                    <span className="uppercase">ALERTAS COM MÉTRICAS MANUAIS</span>
                    <br />
                    <span className="font-normal">Base Sheets</span>
                  </p>
                  <img 
                    src="/monitoringLM_alertas.png" 
                    alt="Monitoramento de Alertas" 
                    className="w-[508.381px] h-[228.352px] object-cover object-top rounded-2xl border border-gray-100 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <ul className="space-y-4 font-bold mt-[30px] pl-[1px]">
                {[
                  "Bases abastecidas manualmente hora a hora.",
                  "Alta demanda operacional.",
                  "Delay para obter as informações sobre as rotas."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-500">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gray-300 rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Present */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="p-10 bg-white border-2 border-[#FFE600] rounded-3xl shadow-xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-[#FFE600]/10 text-[#141414] rounded-xl flex items-center justify-center">
                  <Zap size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-black uppercase">Onde estamos</h3>
                  <p className="text-sm text-gray-400 uppercase tracking-widest">NOV 25 - MAR 2026</p>
                </div>
              </div>

              <div className="space-y-6 mb-10">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase mb-2">GESTÃO DE ALERTAS NO LOGISTICS</p>
                  <img 
                    src="/monitoringLM_alertas_logistics.png" 
                    alt="Gestão Logistics" 
                    className="w-full h-auto rounded-2xl border border-gray-100 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase mb-2">Acompanhamento Post Mortem</p>
                  <img 
                    src="/monitoringLM_postmortem.png" 
                    alt="Post Mortem" 
                    className="w-full h-auto rounded-2xl border border-gray-100 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <ul className="space-y-4">
                {[
                  "Monitoramento em real time pelo sistema oficial (logistics).",
                  "Follow-up ativo de alertas com o MLP.",
                  "Gestão dos gargalos, ações contra os TOP offenders."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-800 font-medium">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-[#FFE600] rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="monitoring-lm-future" className="min-h-screen flex flex-col justify-center bg-gray-50/50 py-12 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          {/* Future Vision */}
          <div>
            <div className="p-8 md:p-12 bg-gray-50 border border-gray-200 rounded-[40px] relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="px-4 py-1 bg-[#141414] text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                    ESTRATÉGICO
                  </div>
                  <h3 className="text-2xl font-bold text-black uppercase">Para onde vamos (Q3 - 2026)</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="flex gap-6">
                      <div className="w-12 h-12 shrink-0 bg-white shadow-sm rounded-full flex items-center justify-center text-[#141414]">
                        <Bell size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-2 text-black">Novos Alertas</h4>
                        <img 
                          src="/monitoringLM_new_alertas.png" 
                          alt="Novos Alertas" 
                          className="w-full h-auto mt-[30px] rounded-2xl border border-gray-100 shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                    <div className="flex gap-6">
                      <div className="w-12 h-12 shrink-0 bg-white shadow-sm rounded-full flex items-center justify-center text-[#141414]">
                        <Smartphone size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-2 text-black">Canal oficial de comunicação</h4>
                        <img 
                          src="/monitoringLM_comunicacao.png" 
                          alt="Comunicação Canal Oficial" 
                          className="w-full h-auto mt-10 rounded-2xl border border-gray-100 shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-8">
                    <div className="flex gap-6">
                      <div className="w-12 h-12 shrink-0 bg-white shadow-sm rounded-full flex items-center justify-center text-[#141414]">
                        <BarChart3 size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-2 text-black">Oportunidades DS</h4>
                        <img 
                          src="/monitoringLM_DS.png" 
                          alt="Oportunidades Data Science" 
                          className="w-full h-auto rounded-2xl border border-gray-100 shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                    <div className="flex gap-6">
                      <div className="w-12 h-12 shrink-0 bg-white shadow-sm rounded-full flex items-center justify-center text-[#141414]">
                        <RefreshCcw size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-2 text-black mt-[-13px]">Quebra de Silos</h4>
                        <img 
                          src="/monitoringLM_routing.png" 
                          alt="Routing Integration" 
                          className="w-full h-auto rounded-2xl border border-gray-100 shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-8 bg-white rounded-3xl border border-gray-100 shadow-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                    <ul className="space-y-4">
                      {[
                        "Permitir medir o Stem out planejado vs realizado sistemicamente.",
                        "Visibilidade sobre paradas comerciais pendentes.",
                        "Comunicação padrão e possibilidade de SLAs de respostas."
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-800 font-medium">
                          <div className="mt-1.5 w-1.5 h-1.5 bg-[#FFE600] rounded-full shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-4 -mr-6">
                      {[
                        "Atuar nos focos direcionados ( Paradas comerciais, uso do vou para lá).",
                        "Tracionar as oportunidades de rotas com routing ( ORH, Stem out e DPPH, positivos e negativos).",
                        "Ajustar o sistema para recalibragem de routing com monitoring."
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-800 font-medium">
                          <div className="mt-1.5 w-1.5 h-1.5 bg-[#FFE600] rounded-full shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Decorative element */}
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#FFE600] rounded-full blur-[100px] opacity-10" />
            </div>
          </div>
        </div>
      </section>

      <section id="monitoring-lm-alerts" className="min-h-screen flex flex-col justify-center bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          {/* Alerts Grid */}
          <div className="mb-16">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-2 block">Operacional</span>
                <h3 className="text-4xl font-bold uppercase tracking-tighter text-black">Alertas Ativos</h3>
              </div>
              <div className="hidden md:block h-px flex-1 mx-8 bg-gray-200" />
              <div className="text-right">
                <span className="text-2xl font-light text-gray-300">04</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  title: "Veículos Inativos", 
                  desc: "Motorista parado acima de 25 minutos fora do raio da base.",
                  icon: <Truck size={20} />
                },
                { 
                  title: "Rotas Demoradas", 
                  desc: "Cálculo de ORH faltante baseado nos primeiros 10% de entregas.",
                  icon: <Clock size={20} />
                },
                { 
                  title: "Sacas DC/NEx", 
                  desc: "Pendência do driver na entrega da saca após 11:30h.",
                  icon: <Package size={20} />
                },
                { 
                  title: "Início Demorado", 
                  desc: "Nodo recebeu pcts mas não despachou veículos após 13h.",
                  icon: <Bell size={20} />
                }
              ].map((alert, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#FFE600] group-hover:text-black transition-colors">
                    {alert.icon}
                  </div>
                  <h4 className="text-lg font-bold mb-3 text-black">{alert.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{alert.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* New Alerts Details */}
          <div>
            <h3 className="text-3xl font-bold uppercase tracking-tighter mb-12 flex items-center gap-4 text-black">
              <span className="w-8 h-px bg-[#FFE600]" />
              Novos Alertas Last Mile
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Alert 1 */}
              <div className="p-10 bg-gray-50 border border-gray-200 rounded-3xl">
                <h4 className="text-2xl font-bold text-black mb-4">Paradas próximas a fechar</h4>
                <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                  Emitir alertas de paradas comerciais próximas ao horário de fechamento com entregas pendentes. 
                  O objetivo é priorizar essas visitas e reduzir o índice de insucesso por 'estabelecimento fechado'.
                </p>
                
                <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">Como se calcula</h5>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="text-[10px] font-bold text-black py-1 px-2 border border-black/10 rounded h-fit bg-[#FFE600]">INÍCIO</div>
                      <p className="text-xs text-gray-600">Rota tem {">=1"} parada comercial pendente faltando 60 min para fechar.</p>
                    </div>
                    <div className="flex gap-4">
                      <div className="text-[10px] font-bold text-green-600 py-1 px-2 border border-green-500/10 rounded h-fit bg-green-50">FIM</div>
                      <p className="text-xs text-gray-600">Paradas incluídas no alerta receberam tentativa de entrega (exitosa ou falida).</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Alert 2 */}
              <div className="p-10 bg-gray-50 border border-gray-200 rounded-3xl">
                <h4 className="text-2xl font-bold text-black mb-4">Rotas com Stem out atrasados</h4>
                <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                  Detecção de atrasos críticos no primeiro trecho da rota (Saída do SVC até 1ª parada). 
                  O objetivo é a intervenção imediata para preservar o SLA da rota. Restrito a operações de SVC.
                </p>
                
                <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">Como se calcula</h5>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="text-[10px] font-bold text-black py-1 px-2 border border-black/10 rounded h-fit bg-[#FFE600]">INÍCIO</div>
                      <p className="text-xs text-gray-600">Stem out executado supera o planificado em um X% (Stem Out Neto {">"} Planificado * (1+X%)).</p>
                    </div>
                    <div className="flex gap-4">
                      <div className="text-[10px] font-bold text-green-600 py-1 px-2 border border-green-500/10 rounded h-fit bg-green-50">FIM</div>
                      <p className="text-xs text-gray-600">Se realiza uma tentativa de entrega (o driver chega na primeira parada).</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Call to Action */}
      <footer className="py-20 bg-white border-t border-black/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#FFE600] rounded-full flex items-center justify-center font-bold">ML</div>
            <div>
              <div className="font-bold text-lg">Control Tower</div>
              <div className="text-gray-400 text-xs uppercase tracking-widest">Monitoring LM 2026</div>
            </div>
          </div>
          <div className="flex gap-12 text-sm font-medium text-gray-500">
            <div className="flex flex-col gap-2">
              <span className="text-black font-bold uppercase text-[10px] tracking-widest mb-2">Contatos</span>
              <span>elias.santos@mercadolivre.com</span>
              <span>denise.bezerra@mercadolivre.com</span>
              <span>lesllye.queiroga@mercadolivre.com</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-black font-bold uppercase text-[10px] tracking-widest mb-2">Localização</span>
              <span>MLB - São Paulo</span>
              <span>MLB - São Paulo</span>
              <span>MLB - São Paulo</span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-black/5 text-[10px] text-gray-400 uppercase tracking-[0.2em] text-center">
          © 2026 Mercado Livre - Confidencial
        </div>
      </footer>
    </div>
  );
}
