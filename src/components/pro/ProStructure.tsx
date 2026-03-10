"use client"

import { Container, Section } from "@/components/ui/Container"
import { ShieldCheck, GraduationCap } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"

export function ProStructure() {
    const [modalOpen, setModalOpen] = useState(false)
    return (
        <Section id="structure" className="bg-[#FCFBF9] border-t border-[#E0DDD8]">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
                    <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">
                        ТАРИФ ДЛЯ СПЕЦИАЛИСТОВ
                    </p>
                    <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29] mb-6">
                        Структура обучения: от фундамента личности к методологии
                    </h2>
                    <p className="text-[#2C2A29]/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                        Главный инструмент помогающего практика — это он сам. Невозможно провести клиента туда, где вы не были сами. Поэтому программа делится на два взаимосвязанных блока.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 relative max-w-5xl mx-auto">

                    {/* Connecting line for desktop */}
                    <div className="hidden lg:block absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-12 h-[1px] bg-[#B89C81]/40 z-0" />

                    {/* Block 1 */}
                    <div className="bg-white p-8 md:p-12 border border-[#E0DDD8] border-l-4 lg:border-l-0 lg:border-b-4 border-l-[#B89C81] lg:border-b-[#B89C81] relative shadow-sm z-10 w-full hover:-translate-y-1 transition-transform duration-500">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 shrink-0 rounded-full bg-[#EFECE6] flex items-center justify-center text-[#2C2A29]">
                                <ShieldCheck className="w-6 h-6" strokeWidth={1.5} />
                            </div>
                            <div>
                                <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase">Блок 1</p>
                                <h3 className="font-serif text-2xl text-[#2C2A29]">Личная опора</h3>
                            </div>
                        </div>
                        <p className="text-[#B89C81] text-sm uppercase tracking-wider mb-6 pb-4 border-b border-[#E0DDD8]/50">
                            5 недель терапевтической группы
                        </p>
                        <p className="text-[#2C2A29]/80 font-light leading-relaxed">
                            Вы проходите весь путь по системе «4 опор» вместе с остальными участниками. Выстраиваете свою автономную устойчивость, прорабатываете синдром самозванца, личную Тень и учитесь честной коммуникации на практике внутри группы.
                        </p>
                    </div>

                    {/* Block 2 */}
                    <div className="bg-[#1C1A19] text-[#FCFBF9] p-8 md:p-12 relative shadow-2xl z-10 w-full hover:-translate-y-1 transition-transform duration-500">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 shrink-0 rounded-full bg-[#B89C81]/20 flex items-center justify-center text-[#B89C81]">
                                <GraduationCap className="w-6 h-6" strokeWidth={1.5} />
                            </div>
                            <div>
                                <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase">Блок 2</p>
                                <h3 className="font-serif text-2xl text-white">Методология и Супервизия</h3>
                            </div>
                        </div>
                        <p className="text-[#B89C81] text-sm uppercase tracking-wider mb-6 pb-4 border-b border-[#B89C81]/20">
                            Отдельный состав коллег
                        </p>
                        <p className="text-white/80 font-light leading-relaxed mb-6">
                            Мы встречаемся закрытым кругом профессионалов для «распаковки» метода:
                        </p>

                        <ul className="space-y-4">
                            {[
                                "Как адаптировать арсенал практик именно под вашу нишу",
                                "Супервизия ваших самых сложных клиентских кейсов: разберем ошибки, найдем решения",
                                "Как выстроить свою практику: перевод клиентов с разовых сессий в дорогостоящий долгосрочный трекинг"
                            ].map((li, i) => (
                                <li key={i} className="flex gap-3 text-white/70 font-light text-sm leading-relaxed">
                                    <span className="text-[#B89C81] mt-1 shrink-0">—</span>
                                    {li}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-16 flex justify-center">
                    <Button size="lg" onClick={() => setModalOpen(true)}>
                        Записаться на диагностику
                    </Button>
                </div>

            </Container>
            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </Section>
    )
}
