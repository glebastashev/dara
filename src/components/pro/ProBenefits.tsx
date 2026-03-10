"use client"

import { Container, Section } from "@/components/ui/Container"
import { Shield, TrendingUp, Star } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"

export function ProBenefits() {
    const [modalOpen, setModalOpen] = useState(false)
    const benefits = [
        {
            icon: <Shield className="w-8 h-8" strokeWidth={1} />,
            title: "Железобетонная уверенность",
            text: "Вам больше не будет страшно перед «сложными» клиентами. Вы навсегда забудете тревогу и фразу «я не знаю, что с этим делать» на сессии."
        },
        {
            icon: <TrendingUp className="w-8 h-8" strokeWidth={1} />,
            title: "Кратный рост дохода",
            text: "Вы уйдете от выгорания на дешевых разовых консультациях и начнете продавать комплексный результат с высоким чеком. У вас появится прозрачный трек ведения клиента."
        },
        {
            icon: <Star className="w-8 h-8" strokeWidth={1} />,
            title: "Сарафанное радио",
            text: "Вы начнете выдавать результаты, которые видны не только в кабинете, но и в реальной жизни. О таких изменениях клиенты будут рассказывать всем знакомым."
        }
    ]

    return (
        <Section id="benefits" className="bg-[#1C1A19] text-[#FCFBF9] py-24 md:py-32 relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[#B89C81]/5 -skew-x-12 translate-x-1/4 pointer-events-none" />
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 border-[1px] border-[#B89C81]/10 rounded-full pointer-events-none -translate-x-1/2" />

            <Container className="relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
                    <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">
                        НОВЫЙ УРОВЕНЬ
                    </p>
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-5xl mb-6 leading-[1.1]">
                        Инвестиция, которая выведет вас <span className="italic">в топ специалистов</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {benefits.map((benefit, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center group">
                            <div className="w-20 h-20 rounded-full bg-[#2C2A29] border border-[#B89C81]/30 flex items-center justify-center text-[#B89C81] mb-8 group-hover:bg-[#B89C81] group-hover:text-white transition-all duration-500 shadow-[0_0_30px_rgba(184,156,129,0.05)] group-hover:shadow-[0_0_40px_rgba(184,156,129,0.2)]">
                                {benefit.icon}
                            </div>
                            <h3 className="font-serif text-2xl tracking-wide text-[#EFECE6] mb-4">
                                {benefit.title}
                            </h3>
                            <p className="text-[#FCFBF9]/60 font-light text-sm md:text-base leading-relaxed max-w-sm">
                                {benefit.text}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 flex justify-center">
                    <Button size="lg" className="bg-white text-[#1C1A19] hover:bg-[#B89C81] hover:text-white border-white hover:border-[#B89C81]" onClick={() => setModalOpen(true)}>
                        Записаться на персональную диагностику
                    </Button>
                </div>
            </Container>
            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </Section>
    )
}
