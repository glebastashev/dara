"use client"

import { useState } from "react"
import { Container, Section } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"
import { Check } from "lucide-react"

export function Pricing() {
    const [modalOpen, setModalOpen] = useState(false)

    const tariffs = [
        {
            name: "Групповая терапия",
            forWho: "Для тех, кто готов меняться в бережном и поддерживающем окружении.",
            features: [
                "Участие в 5 онлайн-сессиях (по 2-3 часа).",
                "Закрытый чат участников + поддержка куратора.",
                "Доступ к записям и материалам на 3 месяца.",
                "Парные практики (с бадди) между сессиями.",
            ],
            isHighlighted: true,
            badge: "Основной формат"
        },
        {
            name: "Личное ведение",
            forWho: "Для тех, кому нужен индивидуальный темп и максимальная приватность.",
            features: [
                "Все материалы групповой программы.",
                "5 персональных сессий лично с Дарой Десятовой (по 60 мин).",
                "Прямой чат с Дарой в Telegram (поддержка 24/7).",
                "Глубокий персональный разбор сценарных паттернов.",
            ],
            isHighlighted: false
        }
    ]

    return (
        <>
            <Section id="pricing" className="bg-[#FCFBF9] border-t border-[#E0DDD8]/50">
                <Container size="default">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">Формат работы</p>
                        <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29] mb-4">
                            Выберите комфортную глубину
                        </h2>
                        <p className="text-lg text-[#2C2A29]/70">
                            Попадание в программу — только через диагностическую сессию.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {tariffs.map((tariff, idx) => (
                            <div
                                key={idx}
                                className={`flex flex-col p-8 md:p-10 transition-all duration-300 relative bg-white ${tariff.isHighlighted
                                    ? 'border-2 border-[#B89C81] shadow-xl md:-translate-y-4'
                                    : 'border border-[#E0DDD8] hover:border-[#B89C81]/50 shadow-sm mt-0 md:mt-4'
                                    }`}
                            >
                                {tariff.isHighlighted && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#B89C81] text-white px-4 py-1 text-xs uppercase tracking-widest whitespace-nowrap">
                                        {tariff.badge}
                                    </div>
                                )}

                                <h3 className="font-serif text-3xl text-[#2C2A29] mb-4">
                                    {tariff.name}
                                </h3>

                                <p className="text-[#2C2A29]/70 font-light text-sm mb-8 pb-8 border-b border-[#EFECE6]">
                                    {tariff.forWho}
                                </p>

                                <ul className="flex-grow flex flex-col gap-4 mb-10">
                                    {tariff.features.map((feature, fIdx) => (
                                        <li key={fIdx} className="flex gap-3 items-start">
                                            <Check className="w-5 h-5 text-[#B89C81] shrink-0 mt-0.5" />
                                            <span className="text-[#2C2A29]/80 font-light leading-relaxed text-sm">
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    onClick={() => setModalOpen(true)}
                                    className={`w-full ${tariff.isHighlighted ? 'bg-[#2C2A29] text-white hover:bg-[#B89C81]' : ''}`}
                                    variant={tariff.isHighlighted ? 'default' : 'outline'}
                                >
                                    Записаться на диагностику
                                </Button>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>

            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </>
    )
}
