"use client"

import { Container, Section } from "@/components/ui/Container"
import { Eye, IterationCcw, ShieldAlert, HeartCrack } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"

export function ProProblems() {
    const [modalOpen, setModalOpen] = useState(false)
    const problems = [
        {
            icon: <Eye className="w-6 h-6" strokeWidth={1.5} />,
            title: "Вижу причину, но нет инструмента",
            text: "Вы сделали разбор, клиент видит свои слепые зоны и спрашивает: «А делать-то что?». А у вас нет пошаговой твердой практики, чтобы дать ему результат «здесь и сейчас»."
        },
        {
            icon: <IterationCcw className="w-6 h-6" strokeWidth={1.5} />,
            title: "Терапия как жвачка",
            text: "Вы месяцами ведете клиента через сопротивление мозга, он всё понимает головой, но в жизни ничего не меняет. Процесс превращается в бесцельные разговоры."
        },
        {
            icon: <ShieldAlert className="w-6 h-6" strokeWidth={1.5} />,
            title: "Страх ошибки и самозванец",
            text: "Вы боитесь навредить клиенту, если столкнетесь с глубокой травмой, потому что вам не хватает клинической базы и уверенности в сложных, нестандартных ситуациях."
        },
        {
            icon: <HeartCrack className="w-6 h-6" strokeWidth={1.5} />,
            title: "Позиция «Спасателя»",
            text: "Вы отдаете весь ресурс, пытаясь «спасти» клиента-жертву, работаете за низкий чек на разовых сессиях и не понимаете, как выстроить стабильную, дорогую практику."
        }
    ]

    return (
        <Section id="problems" className="bg-white border-y border-[#E0DDD8]">
            <Container size="default">

                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
                    <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29] mb-6">
                        Вы чувствуете, что уперлись в профессиональный потолок?
                    </h2>
                    <p className="text-[#2C2A29]/70 text-base md:text-lg leading-relaxed">
                        Помогающий специалист (будь то психолог, коуч, телесный терапевт, нумеролог или астролог) ежедневно сталкивается с тяжелыми запросами клиентов: от проблем с реализацией и сепарацией до тяжелых созависимостей и отсутствия личных границ.
                    </p>
                    <p className="mt-8 font-serif italic text-xl text-[#B89C81]">
                        Узнаете себя в этих ситуациях?
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {problems.map((problem, idx) => (
                        <div
                            key={idx}
                            className="bg-[#FCFBF9] p-8 md:p-10 border border-[#E0DDD8]/60 hover:border-[#B89C81] hover:shadow-[0_10px_40px_-10px_rgba(184,156,129,0.15)] transition-all duration-500 rounded-sm group flex flex-col md:flex-row gap-6 items-start"
                        >
                            <div className="w-14 h-14 shrink-0 rounded-full bg-white border border-[#E0DDD8] flex items-center justify-center text-[#B89C81] group-hover:bg-[#B89C81] group-hover:text-white group-hover:border-[#B89C81] transition-colors duration-500 shadow-sm">
                                {problem.icon}
                            </div>
                            <div>
                                <h3 className="font-serif text-xl tracking-wide text-[#2C2A29] mb-3 group-hover:text-[#B89C81] transition-colors duration-300">
                                    {problem.title}
                                </h3>
                                <p className="text-[#2C2A29]/75 font-light text-sm md:text-base leading-relaxed">
                                    {problem.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 flex justify-center">
                    <Button size="lg" onClick={() => setModalOpen(true)}>
                        Записаться на диагностику
                    </Button>
                </div>

            </Container>
            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </Section>
    )
}
