"use client"

import { useState } from "react"
import { Container, Section } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"
import { ArrowRight } from "lucide-react"

export function ProFinalCTA() {
    const [modalOpen, setModalOpen] = useState(false)

    return (
        <>
            <Section className="bg-[#B89C81] border-b border-[#E0DDD8] py-24 md:py-32 relative overflow-hidden text-white">
                {/* Abstract graphic */}
                <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-white/10 rounded-full blur-[80px] pointer-events-none" />

                <Container size="sm" className="relative z-10 text-center">

                    <p className="text-white/80 text-xs font-semibold tracking-[0.2em] uppercase mb-4">
                        ОТБОР В ГРУППУ
                    </p>

                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight drop-shadow-sm">
                        Это не просто курс.<br className="hidden md:block" /> Это <span className="italic text-white/90">передача мастерства</span>.
                    </h2>

                    <p className="text-white/90 font-light text-lg md:text-xl mb-6 leading-relaxed max-w-2xl mx-auto">
                        Я беру в эту группу ограниченное количество специалистов, чтобы в формате супервизии уделить внимание практике каждого из вас.
                    </p>

                    <p className="text-white font-medium text-lg mb-10 leading-relaxed max-w-2xl mx-auto bg-black/10 p-6 rounded-sm inline-block backdrop-blur-sm border border-white/20">
                        Ваш первый шаг — установочная диагностическая сессия со мной. На созвоне мы разберем затыки в вашей текущей практике и поймем, как система «4 опор» поможет вам работать эффективнее.
                    </p>

                    <div className="flex flex-col items-center gap-6">
                        <Button
                            size="lg"
                            className="w-full md:w-auto text-lg px-12 h-16 shadow-2xl hover:scale-105 transition-all bg-[#2C2A29] text-white hover:bg-[#1C1A19] border-none group"
                            onClick={() => setModalOpen(true)}
                        >
                            Записаться на персональную диагностику
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>

                        <p className="text-xs text-white/70 uppercase tracking-widest font-medium">
                            Места в супервизионной группе ограничены
                        </p>
                    </div>

                </Container>
            </Section>

            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </>
    )
}
