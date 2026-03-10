"use client"

import { Container, Section } from "@/components/ui/Container"
import { motion } from "framer-motion"
import { Scissors, Gem, Rocket, HeartHandshake } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"

export function ProResults() {
    const [modalOpen, setModalOpen] = useState(false)
    const cases = [
        {
            icon: <Scissors className="w-5 h-5" strokeWidth={1.5} />,
            title: "Моментальная сепарация",
            setup: "23-летняя девушка жила с мамой в одной квартире под полным контролем.",
            result: "Сепарация за несколько сессий, выстраивание границ (позиция «взрослый-взрослый») и первые отношения."
        },
        {
            icon: <Gem className="w-5 h-5" strokeWidth={1.5} />,
            title: "Отмена развода и «Новый медовый месяц»",
            setup: "Пара на грани развода из-за отсутствия самоценности у жены (воспринимала каждое замечание в штыки).",
            result: "Вышли на взрослый диалог, передумали разводиться, ждут малыша."
        },
        {
            icon: <Rocket className="w-5 h-5" strokeWidth={1.5} />,
            title: "Масштабирование (От отношений к карьере)",
            setup: "Клиентка пришла с запросом на реализацию.",
            result: "Анализ механизмов психики привел к тому, что через полгода она получила и повышение по службе, и здоровые партнерские отношения."
        },
        {
            icon: <HeartHandshake className="w-5 h-5" strokeWidth={1.5} />,
            title: "Выход из синдрома «40 кошек»",
            setup: "Девушки и даже 58-летняя женщина, поставившая на себе крест.",
            result: "Проработка блоков, возвращение в мир свиданий, флирта и первые взаимные отношения, полные нежности."
        }
    ]

    return (
        <Section id="results" className="bg-[#FCFBF9]">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
                    <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">
                        КЕЙСЫ МЕТОДА
                    </p>
                    <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29] mb-6">
                        Какие результаты дает система «4 опор» на практике?
                    </h2>
                    <p className="text-[#2C2A29]/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                        Внедрив эту методологию, вы сможете давать своим клиентам такие же выдающиеся, измеримые результаты.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cases.map((caseItem, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="bg-white p-8 border border-[#E0DDD8] hover:border-[#B89C81]/50 group transition-colors duration-300 flex flex-col rounded-sm"
                        >
                            <div className="w-12 h-12 rounded-full bg-[#FCFBF9] border border-[#E0DDD8] flex items-center justify-center text-[#B89C81] mb-6 shadow-sm">
                                {caseItem.icon}
                            </div>

                            <h3 className="font-serif text-xl text-[#2C2A29] mb-4 group-hover:text-[#B89C81] transition-colors">
                                {caseItem.title}
                            </h3>

                            <div className="flex-1">
                                <p className="text-[#2C2A29]/60 text-sm mb-4 italic">
                                    "{caseItem.setup}"
                                </p>
                            </div>

                            <div className="mt-4 pt-4 border-t border-[#E0DDD8]/50">
                                <span className="text-[10px] uppercase tracking-widest text-[#B89C81] block mb-2 font-medium">Результат метода</span>
                                <p className="text-[#2C2A29]/80 text-sm leading-relaxed">
                                    {caseItem.result}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 md:mt-24 max-w-4xl mx-auto">
                    <div className="bg-[#EFECE6]/50 p-8 md:p-12 border-l-2 border-[#B89C81] rounded-r-sm">
                        <p className="font-serif text-xl md:text-2xl text-[#2C2A29] leading-relaxed text-center md:text-left">
                            «Я не обещаю, что вы станете для клиентов волшебной таблеткой. Но я дам вам в руки ту самую "удочку" — <span className="italic text-[#B89C81]">твердые навыки</span>, с помощью которых ваши клиенты сами смогут выстраивать здоровые отношения с собой, карьерой и всем миром».
                        </p>
                    </div>
                </div>

                <div className="mt-16 flex justify-center">
                    <Button size="lg" onClick={() => setModalOpen(true)}>
                        Записаться на персональную диагностику
                    </Button>
                </div>

            </Container>
            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </Section>
    )
}
