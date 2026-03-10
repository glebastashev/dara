"use client"

import { useState } from "react"
import { Container, Section } from "@/components/ui/Container"
import Image from "next/image"
import { RefreshCcw, Cat, HeartHandshake, Crown, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function Scenarios() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    const scenarios = [
        {
            icon: <RefreshCcw className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />,
            title: "День сурка",
            text: "Лица партнеров меняются, а финал один: холод, измены, абьюз."
        },
        {
            icon: <Cat className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />,
            title: "Синдром «40 кошек»",
            text: "В карьере вы успешны, но в личной жизни уверены, что «нормальных мужчин не осталось»."
        },
        {
            icon: <HeartHandshake className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />,
            title: "Спасатель-трудоголик",
            text: "Живете ради мамы, детей или работы. На себя «нет времени» (подсознательный страх близости)."
        },
        {
            icon: <Crown className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />,
            title: "Идеализатор",
            text: "Ищете принца по 150 пунктам, чтобы скрыть страх быть «недостаточно хорошей» рядом с реальным человеком."
        }
    ]

    return (
        <Section id="scenarios" className="relative bg-[#FCFBF9] overflow-hidden">
            <Container size="default" className="relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

                    {/* Left Typography Section */}
                    <div className="lg:w-5/12 lg:sticky lg:top-32 relative">
                        {/* Soft background glow behind text */}
                        <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#B89C81]/10 rounded-full blur-[80px] pointer-events-none" />

                        <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4 relative z-10">
                            Точка «А»
                        </p>
                        <h2 className="font-serif text-3xl md:text-5xl lg:text-5xl text-[#2C2A29] mb-6 leading-[1.15] relative z-10">
                            Узнаете свой сценарий?
                        </h2>
                        <p className="text-base text-[#2C2A29]/70 leading-relaxed font-light mb-10 md:mb-12 relative z-10">
                            Мы не просто снимаем симптомы, мы находим корневую причину: ваш повторяющийся паттерн. С чем мы чаще всего сталкиваемся на программе:
                        </p>

                        <div className="hidden lg:block text-xs font-serif uppercase tracking-widest relative z-10 mt-12">
                            <p className="text-[#2C2A29]/50 mb-4">Какой выход?</p>
                            <a href="#methodology" className="inline-block border-b border-[#B89C81] text-[#2C2A29] hover:text-[#B89C81] transition-colors pb-1">
                                К методологии &rarr;
                            </a>
                        </div>
                    </div>

                    {/* Right Accordion Section */}
                    <div className="lg:w-7/12 w-full flex flex-col gap-4">
                        {scenarios.map((scenario, idx) => {
                            const isOpen = openIndex === idx

                            return (
                                <div
                                    key={idx}
                                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                                    className={`group cursor-pointer rounded-2xl border transition-all duration-500 overflow-hidden ${isOpen ? 'bg-white border-[#B89C81]/40 shadow-[0_20px_40px_rgba(44,42,41,0.04)]' : 'bg-transparent border-[#E0DDD8]/60 hover:border-[#B89C81]/50 hover:bg-white/50'}`}
                                >
                                    <div className="px-6 py-5 md:px-8 md:py-7 flex items-center justify-between gap-6">
                                        <div className="flex items-center gap-6">
                                            <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border transition-all duration-500 shrink-0 ${isOpen ? 'bg-[#B89C81] border-[#B89C81] text-white' : 'bg-[#FCFBF9] border-[#E0DDD8] text-[#B89C81] group-hover:bg-[#EFECE6]'}`}>
                                                {scenario.icon}
                                            </div>
                                            <h3 className={`font-serif text-lg md:text-2xl transition-colors duration-500 ${isOpen ? 'text-[#B89C81]' : 'text-[#2C2A29]'}`}>
                                                {scenario.title}
                                            </h3>
                                        </div>
                                        <div className={`w-8 h-8 rounded-full border border-[#E0DDD8] flex items-center justify-center shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-180 bg-[#EFECE6] border-transparent' : 'group-hover:border-[#B89C81]'}`}>
                                            <ChevronDown className={`w-4 h-4 transition-colors duration-500 ${isOpen ? 'text-[#2C2A29]' : 'text-[#2C2A29]/50 group-hover:text-[#B89C81]'}`} />
                                        </div>
                                    </div>

                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                                            >
                                                <div className="px-6 pb-6 pt-2 md:px-8 md:pb-8 md:pt-2 md:pl-[104px]">
                                                    <p className="text-[#2C2A29]/80 font-light text-sm md:text-base leading-relaxed">
                                                        {scenario.text}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )
                        })}

                        <div className="lg:hidden text-center text-xs font-serif uppercase tracking-widest mt-12 mb-4">
                            <p className="text-[#2C2A29]/50 mb-4">Какой выход?</p>
                            <a href="#methodology" className="inline-block border-b border-[#B89C81] text-[#2C2A29] hover:text-[#B89C81] transition-colors pb-1">
                                К методологии &rarr;
                            </a>
                        </div>
                    </div>

                </div>
            </Container>
        </Section>
    )
}
