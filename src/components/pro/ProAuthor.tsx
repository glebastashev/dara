"use client"

import Image from "next/image"
import { Container, Section } from "@/components/ui/Container"
import { Check } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"

export function ProAuthor() {
    const [modalOpen, setModalOpen] = useState(false)
    const facts = [
        {
            title: "Клинический психолог и Супервизор",
            text: "8 лет практики, 2 высших образования (в т.ч. лингвист — читаю мировые исследования в оригинале). Официальное право преподавания в ВУЗах, работа в 2 институтах психологии."
        },
        {
            title: "Масштабный наставник",
            text: "Регулярно провожу клинические супервизии. Максимальная группа психологов, для которых я преподавала одновременно — 150 человек."
        },
        {
            title: "Фундаментальная клиническая база",
            text: "Кризисная психотерапия (285 ч.), телесная психотерапия (430 ч.), коморбидность тревожных расстройств (72 ч.) и клиническая суицидология (72 ч.)."
        },
        {
            title: "Мастерство коммуникации",
            text: "Дипломированный режиссер (ГИТИС, 1736 часов). Спикер федерального проекта «Лидеры России» (лекции на 400+ человек)."
        },
        {
            title: "Всё пропущено через личный опыт",
            text: "Сама преодолела опыт брака с абьюзом и зависимостями, выстроив здоровое, полное любви партнерство."
        }
    ]

    return (
        <Section id="author" className="bg-[#1C1A19] text-[#FCFBF9] py-24 md:py-32">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

                    {/* Image Column */}
                    <div className="relative order-2 lg:order-1">
                        {/* Abstract background shapes */}
                        <div className="absolute -top-10 -left-10 w-64 h-64 border border-[#B89C81]/20 rounded-full" />
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 border border-[#B89C81]/20 rounded-full" />

                        <div className="relative aspect-[3/4] md:aspect-square lg:aspect-[3/4] w-full max-w-md mx-auto overflow-hidden shadow-2xl rounded-sm">
                            <Image
                                src="/photo/pro-author-new.jpg"
                                alt="Дара Десятова"
                                fill
                                className="object-cover grayscale-[0.3]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A19] via-transparent to-transparent opacity-80" />
                        </div>

                        {/* Floating tag */}
                        <div className="absolute bottom-10 -right-4 md:-right-10 bg-[#B89C81] text-white p-6 shadow-2xl max-w-[220px]">
                            <p className="font-serif text-xl leading-tight">
                                Учитесь у того, кто уже обучает профессионалов
                            </p>
                        </div>
                    </div>

                    {/* Text Column */}
                    <div className="order-1 lg:order-2">
                        <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">
                            Наставник и Супервизор
                        </p>
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-5xl mb-12 leading-[1.1]">
                            Дара Десятова
                        </h2>

                        <div className="space-y-8">
                            {facts.map((fact, idx) => (
                                <div key={idx} className="flex items-start gap-4 group">
                                    <div className="shrink-0 mt-1">
                                        <div className="w-6 h-6 rounded-full border border-[#B89C81] flex items-center justify-center bg-[#B89C81]/10 group-hover:bg-[#B89C81] transition-colors duration-300">
                                            <Check className="w-3.5 h-3.5 text-[#B89C81] group-hover:text-white transition-colors duration-300" strokeWidth={3} />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-serif text-xl tracking-wide text-[#EFECE6] mb-2">
                                            {fact.title}
                                        </h3>
                                        <p className="text-[#FCFBF9]/60 font-light text-sm md:text-base leading-relaxed">
                                            {fact.text}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12">
                            <Button size="lg" className="w-full md:w-auto bg-white text-[#1C1A19] hover:bg-[#B89C81] hover:text-white border-white hover:border-[#B89C81]" onClick={() => setModalOpen(true)}>
                                Записаться на диагностику
                            </Button>
                        </div>
                    </div>

                </div>
            </Container>
            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </Section>
    )
}
