"use client"

import { useState } from "react"
import { Container, Section } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"

export function FinalCTA() {
    const [modalOpen, setModalOpen] = useState(false)

    return (
        <>
            <Section className="bg-[#EFECE6] border-b border-[#E0DDD8]">
                <Container size="sm" className="text-center">

                    <h2 className="font-serif text-4xl md:text-6xl text-[#2C2A29] mb-8 leading-tight">
                        Начнем с бесплатной диагностики.
                    </h2>

                    <p className="text-[#2C2A29]/80 font-light text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
                        Программа требует готовности к изменениям, поэтому мы не берем всех. На 30-минутной установочной сессии мы разберем ваш сценарий, наметим план действий и поймем, подходим ли мы друг другу.
                    </p>

                    <Button
                        size="lg"
                        className="w-full md:w-auto text-lg px-12 h-16 shadow-xl hover:scale-105 transition-transform"
                        onClick={() => setModalOpen(true)}
                    >
                        Забронировать диагностику
                    </Button>

                    <p className="text-xs text-[#2C2A29]/60 uppercase tracking-widest mt-6">
                        Количество мест строго ограничено (не более 20 человек)
                    </p>

                </Container>
            </Section>

            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </>
    )
}
