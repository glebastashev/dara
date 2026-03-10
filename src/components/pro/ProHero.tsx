"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/Button"
import { Container, Section } from "@/components/ui/Container"
import { motion } from "framer-motion"
import { LeadFormModal } from "@/components/LeadFormModal"

export function ProHero() {
    const [modalOpen, setModalOpen] = useState(false)

    return (
        <>
            <Section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#FCFBF9]">
                {/* Architectural Background Elements */}
                <div className="absolute top-0 left-0 w-1/2 h-full bg-[#EFECE6]/40 skew-x-12 -translate-x-1/4 pointer-events-none" />
                <div className="absolute top-20 right-10 w-80 h-80 border-[1px] border-[#E0DDD8]/60 rounded-full pointer-events-none" />
                <div className="absolute bottom-10 right-1/4 w-40 h-40 border-[1px] border-[#B89C81]/20 rounded-full pointer-events-none" />

                <Container className="relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="lg:col-span-7 max-w-2xl"
                        >
                            <div className="inline-block bg-[#EFECE6] px-4 py-1.5 mb-6 rounded-sm">
                                <p className="text-[#B89C81] text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase">
                                    Обучающая терапевтическая и супервизионная группа Дары Десятовой
                                </p>
                            </div>

                            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-[#2C2A29] mb-6">
                                Расширьте профессиональный арсенал и <span className="text-[#B89C81]">заберите систему «4 опор»</span>
                            </h1>
                            <p className="text-base md:text-lg text-[#2C2A29]/80 mb-10 font-light leading-relaxed">
                                Комплексная методология на стыке клинической психотерапии, телесных практик и режиссуры для психологов, коучей и эзотериков. Обретите железобетонную уверенность в сложных случаях, перестаньте быть «костылем» для чужой боли и увеличьте доход, внедрив формат долгосрочного трекинга.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                                <Button size="lg" className="w-full sm:w-auto hover:shadow-lg transition-all duration-300" onClick={() => setModalOpen(true)}>
                                    Записаться на персональную диагностику
                                </Button>
                            </div>
                        </motion.div>

                        {/* Image / Graphic Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                            className="lg:col-span-5 relative flex justify-center lg:justify-end"
                        >
                            <div className="relative w-full max-w-sm aspect-[4/5] bg-stone-100 shadow-2xl overflow-hidden rounded-sm group">
                                <Image
                                    src="/photo/Screenshot 2026-03-10 at 11.16.01.png"
                                    alt="Дара Десятова на сцене"
                                    fill
                                    className="object-cover object-center grayscale-[0.2] contrast-105 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                    priority
                                />
                                {/* Overlay gradient for premium feel */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2A29]/60 via-transparent to-transparent opacity-80" />
                            </div>

                            {/* Floating glass card */}
                            <div className="absolute -bottom-6 -left-4 md:-bottom-8 md:-left-12 bg-white/80 backdrop-blur-md border border-white p-5 md:p-6 shadow-xl max-w-[220px] md:max-w-[260px] z-20 rounded-sm">
                                <p className="font-serif text-2xl md:text-3xl font-light text-[#B89C81] mb-1">Методология</p>
                                <p className="text-[10px] md:text-xs uppercase tracking-widest text-[#2C2A29]/80 leading-relaxed">Для гарантированных результатов клиентов</p>
                            </div>
                        </motion.div>

                    </div>
                </Container>
            </Section>

            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </>
    )
}
