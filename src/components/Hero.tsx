"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/Button"
import { Container, Section } from "@/components/ui/Container"
import { motion } from "framer-motion"
import { LeadFormModal } from "@/components/LeadFormModal"

export function Hero() {
    const [modalOpen, setModalOpen] = useState(false)

    return (
        <>
            <Section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[var(--background)]">
                {/* Architectural Background Elements */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-[#EFECE6]/30 -skew-x-12 translate-x-1/4 pointer-events-none" />
                <div className="absolute -top-24 -left-24 w-96 h-96 border-[1px] border-[#E0DDD8] rounded-full pointer-events-none opacity-50" />

                <Container className="relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="max-w-xl"
                        >
                            <p className="text-[#B89C81] text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-6">
                                5-недельная терапевтическая группа клинического психолога Дары Десятовой
                            </p>
                            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-[#2C2A29] mb-6">
                                Архитектура функциональных отношений
                            </h1>
                            <p className="text-lg md:text-xl text-[#2C2A29]/80 mb-10 font-light leading-relaxed">
                                Как за 5 недель перестроить фундамент личности и создать взрослую близость.
                                <br className="hidden md:block" />
                                <span className="text-base mt-2 block">
                                    Избавьтесь от деструктивных сценариев и подготовься к созданию настоящей близости. Научный подход на стыке КПТ, психоанализа и телесной терапии без манипуляций и магии.
                                </span>
                            </p>

                            <div className="flex flex-col gap-4 items-start">
                                <Button size="lg" className="w-full md:w-auto hover:scale-105 transition-transform" onClick={() => setModalOpen(true)}>
                                    Записаться на диагностику
                                </Button>
                                <div className="flex items-start gap-3 mt-2">
                                    <span className="text-xl">🎁</span>
                                    <p className="text-xs text-[#2C2A29]/70 italic max-w-sm">
                                        После заполнения анкеты вы получите авторскую телесную практику на обретение внутренней опоры.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                            className="relative lg:h-[600px] flex justify-center lg:justify-end"
                        >
                            {/* Architectural framing behind image */}
                            <div className="absolute top-8 bottom-8 left-8 right-8 border border-[#E0DDD8] z-0 hidden md:block" />

                            <div className="relative z-10 w-full max-w-md aspect-[3/4] lg:aspect-auto lg:h-full bg-stone-100 shadow-2xl overflow-hidden">
                                <Image
                                    src="/photo/hero-new-image.jpg"
                                    alt="Дара Десятова"
                                    fill
                                    className="object-cover object-center grayscale-[0.2] contrast-105 hover:grayscale-0 transition-all duration-700"
                                    priority
                                />
                            </div>

                            {/* Floating glass card */}
                            <div className="absolute -bottom-6 -left-6 md:bottom-12 md:-left-12 bg-white/70 backdrop-blur-md border border-white p-6 shadow-xl max-w-[240px] z-20">
                                <p className="font-serif text-3xl font-light text-[#B89C81] mb-1">8 лет</p>
                                <p className="text-xs uppercase tracking-widest text-[#2C2A29]">Клинической практики и режиссуры</p>
                            </div>
                        </motion.div>

                    </div>
                </Container>
            </Section>

            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </>
    )
}
