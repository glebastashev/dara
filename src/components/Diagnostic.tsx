"use client"

import { useState } from "react"
import { Container, Section } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"
import { Compass, Lightbulb, Map } from "lucide-react"

export function Diagnostic() {
    const [modalOpen, setModalOpen] = useState(false)

    const values = [
        {
            icon: <Compass className="w-6 h-6 text-[#B89C81]" strokeWidth={1.5} />,
            title: "Аудит текущей ситуации",
            text: "Подсветим ваши слепые зоны и выявим реальную причину (а не симптом) повторяющихся сценариев."
        },
        {
            icon: <Map className="w-6 h-6 text-[#B89C81]" strokeWidth={1.5} />,
            title: "Пошаговый план",
            text: "Наметим четкую траекторию выхода из кризиса. Даже если вы не пойдете в программу, у вас останется прозрачный вектор работы."
        },
        {
            icon: <Lightbulb className="w-6 h-6 text-[#B89C81]" strokeWidth={1.5} />,
            title: "Мэтчинг",
            text: "Терапия работает только если есть глубокое доверие. На звонке мы поймем, подходим ли мы друг другу для совместной трансформации."
        }
    ]

    return (
        <>
            <Section id="diagnostic" className="bg-[#EFECE6] border-y border-[#E0DDD8]">
                <Container size="default">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                        {/* Text Side */}
                        <div>
                            <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">Шаг 1</p>
                            <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29] leading-tight mb-6">
                                Что такое бесплатная <br className="hidden lg:block" /> диагностическая сессия?
                            </h2>
                            <p className="text-lg text-[#2C2A29]/80 font-light leading-relaxed mb-8">
                                Программа требует готовности к изменениям и честности с собой. Я не беру всех, потому что берегу поле группы. 30-минутный звонок-знакомство — это фильтр и польза одновременно.
                            </p>

                            <Button
                                size="lg"
                                onClick={() => setModalOpen(true)}
                                className="w-full sm:w-auto shadow-md hover:scale-105 transition-transform"
                            >
                                Оставить заявку на диагностику
                            </Button>
                        </div>

                        {/* Values Side */}
                        <div className="flex flex-col gap-6">
                            {values.map((val, idx) => (
                                <div key={idx} className="bg-white p-6 md:p-8 flex gap-6 items-start shadow-sm border border-[#E0DDD8] hover:border-[#B89C81]/50 transition-colors">
                                    <div className="shrink-0 mt-1">
                                        {val.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-serif text-xl tracking-wide text-[#2C2A29] mb-2">{val.title}</h3>
                                        <p className="text-[#2C2A29]/70 font-light text-sm leading-relaxed">{val.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </Container>
            </Section>

            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </>
    )
}
