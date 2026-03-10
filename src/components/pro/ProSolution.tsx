"use client"

import { Container, Section } from "@/components/ui/Container"
import { BrainCircuit, Waves, Accessibility, Sparkles, Wind } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"

export function ProSolution() {
    const [modalOpen, setModalOpen] = useState(false)
    const arsenal = [
        {
            icon: <BrainCircuit className="w-5 h-5" strokeWidth={1.5} />,
            title: "КПТ и Клиническая база",
            text: "Техники трансформации глубинных убеждений. Вы научитесь работать со сложными случаями (опираясь на мой опыт в суицидологии и кризисной терапии) без страха ошибиться."
        },
        {
            icon: <Waves className="w-5 h-5" strokeWidth={1.5} />,
            title: "Юнгианский психоанализ",
            text: "Умение находить и обезвреживать бессознательные сценарии. Как говорил Юнг: пока клиент не в контакте с бессознательным, оно управляет им, а он называет это судьбой."
        },
        {
            icon: <Accessibility className="w-5 h-5" strokeWidth={1.5} />,
            title: "Телесно-ориентированная психотерапия",
            text: "Маст-хэв XXI века. Вы научитесь давать клиентам практики выгрузки мусора прошлых травм из мышечных панцирей прямо на сессии."
        },
        {
            icon: <Sparkles className="w-5 h-5" strokeWidth={1.5} />,
            title: "Театральные и арт-техники",
            text: "Уникальный инструмент обхода сопротивления мозга. Вы освоите навыки управления вниманием и коммуникацией."
        },
        {
            icon: <Wind className="w-5 h-5" strokeWidth={1.5} />,
            title: "Трансовые методы и ароматерапия",
            text: "Инструменты для мягкой и глубокой работы с травмой на уровне, недоступном обычному рациональному мышлению."
        }
    ]

    return (
        <Section id="solution" className="bg-[#EFECE6] border-b border-[#E0DDD8] relative overflow-clip">
            {/* Background glowing orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/40 rounded-full blur-[120px] pointer-events-none" />

            <Container size="default" className="relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start relative pb-10">

                    {/* Left Sticky Column */}
                    <div className="lg:col-span-5 self-start sticky top-32">
                        <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">
                            Интегративный подход
                        </p>
                        <h2 className="font-serif text-3xl md:text-5xl lg:text-5xl text-[#2C2A29] mb-8 leading-[1.1]">
                            Система «4 опор»
                        </h2>

                        <div className="prose prose-stone text-[#2C2A29]/80 font-light leading-relaxed mb-8">
                            <p>
                                Чтобы выводить клиентов из самых глухих тупиков, одного метода недостаточно.
                            </p>
                            <p>
                                Ваша практика взлетит, когда вы соедините работу с мышлением, бессознательным и телом, выстраивая отношения клиента с самим собой, родными, социумом и партнерами.
                            </p>
                        </div>

                        <div className="p-6 bg-white/60 backdrop-blur-sm border border-[#E0DDD8] rounded-sm shadow-sm inline-block">
                            <p className="font-serif text-xl text-[#2C2A29] mb-2">Какой арсенал вы заберете?</p>
                            <p className="text-sm text-[#2C2A29]/60">5 ключевых дисциплин в одном треке</p>
                        </div>
                    </div>

                    {/* Right Scrolling List */}
                    <div className="lg:col-span-7 flex flex-col gap-6">
                        {arsenal.map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-white p-8 md:p-10 border border-[#E0DDD8]/80 hover:border-[#B89C81] hover:-translate-y-1 transition-all duration-500 shadow-[0_4px_25px_rgba(44,42,41,0.03)] hover:shadow-[0_20px_40px_rgba(184,156,129,0.12)] group rounded-sm"
                            >
                                <div className="flex items-start md:items-center gap-6 mb-4 md:mb-6">
                                    <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#FCFBF9] border border-[#E0DDD8] flex items-center justify-center text-[#B89C81] group-hover:bg-[#B89C81] group-hover:text-white transition-colors duration-500">
                                        {item.icon}
                                    </div>
                                    <h3 className="font-serif text-xl md:text-2xl text-[#2C2A29] tracking-wide leading-tight group-hover:text-[#B89C81] transition-colors duration-300">
                                        {item.title}
                                    </h3>
                                </div>
                                <p className="text-[#2C2A29]/80 font-light text-sm md:text-base leading-relaxed pl-0 md:pl-22">
                                    {item.text}
                                </p>
                            </div>
                        ))}
                    </div>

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
