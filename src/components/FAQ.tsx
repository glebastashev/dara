"use client"

import { useState } from "react"
import { Container, Section } from "@/components/ui/Container"
import { ChevronDown } from "lucide-react"

export function FAQ() {
    const faqs = [
        {
            q: "А если я боюсь открываться в группе?",
            a: "Группа — это самое бережное пространство. Мы выстраиваем жесткие правила безопасности и конфиденциальности на первой встрече."
        },
        {
            q: "Поможет ли это, если я уже замужем?",
            a: "Да. Вы научитесь говорить так, чтобы вернуть в пару близость и тепло, даже если сейчас кажется, что вы просто «соседи»."
        },
        {
            q: "Почему это сработает у меня, если я уже много где была?",
            a: "Потому что мы не занимаемся эзотерикой. Мы работаем с физиологией мозга, телом (снимая зажимы) и бессознательным одновременно. Это системный подход, а не разовая беседа."
        }
    ]

    const [openIdx, setOpenIdx] = useState<number | null>(0)

    return (
        <Section id="faq" className="bg-[#FCFBF9]">
            <Container size="sm">
                <div className="text-center mb-16">
                    <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">FAQ</p>
                    <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29]">
                        Частые вопросы
                    </h2>
                </div>

                <div className="flex flex-col gap-4">
                    {faqs.map((faq, idx) => (
                        <div
                            key={idx}
                            className={`border border-[#E0DDD8] bg-white transition-all overflow-hidden ${openIdx === idx ? 'shadow-md ring-1 ring-[#B89C81]/20' : 'hover:border-[#B89C81]/50'}`}
                        >
                            <button
                                className="w-full px-6 py-6 flex justify-between items-center text-left"
                                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                            >
                                <span className="font-serif text-xl pr-8 text-[#2C2A29]">{faq.q}</span>
                                <ChevronDown
                                    className={`w-5 h-5 text-[#B89C81] shrink-0 transition-transform duration-300 ${openIdx === idx ? 'rotate-180' : ''}`}
                                />
                            </button>

                            <div
                                className={`transition-all duration-300 ease-in-out ${openIdx === idx ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <p className="px-6 pb-6 text-[#2C2A29]/70 font-light leading-relaxed">
                                    {faq.a}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>

            {/* Footer minimal */}
            <footer className="mt-32 border-t border-[#E0DDD8] pt-12 pb-8">
                <Container size="default" className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="font-serif text-xl font-medium tracking-wide text-[#2C2A29]">
                        ДАРА ДЕСЯТОВА
                    </p>
                    <div className="flex space-x-6 text-sm text-[#2C2A29]/60 uppercase tracking-widest text-[10px]">
                        <a href="#" className="hover:text-[#B89C81]">Политика конфиденциальности</a>
                        <a href="#" className="hover:text-[#B89C81]">Оферта</a>
                    </div>
                    <p className="text-[#2C2A29]/40 text-xs">
                        © {new Date().getFullYear()} Все права защищены.
                    </p>
                </Container>
            </footer>
        </Section>
    )
}
