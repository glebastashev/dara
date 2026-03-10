"use client"

import { Container, Section } from "@/components/ui/Container"
import Image from "next/image"
import { Brain, Waves, Sparkles, Theater } from "lucide-react"

export function Methodology() {
    const methods = [
        {
            icon: <Brain className="w-8 h-8 text-[#B89C81]" strokeWidth={1} />,
            title: "1. Опора на себя",
            text: "Трансформируем негативные убеждения через КПТ. Осознаем свою ценность и перестаем искать подтверждение извне."
        },
        {
            icon: <Waves className="w-8 h-8 text-[#B89C81]" strokeWidth={1} />,
            title: "2. Опора в роду (сепарация)",
            text: "Работаем с бессознательным (Юнг). Завершаем деструктивные сценарии, тянущиеся из родительской семьи."
        },
        {
            icon: <Sparkles className="w-8 h-8 text-[#B89C81]" strokeWidth={1} />,
            title: "3. Опора в мире (границы)",
            text: "Телесно-ориентированная терапия. Возвращаем телу право на защиту своих границ, расслабление и позволение."
        },
        {
            icon: <Theater className="w-8 h-8 text-[#B89C81]" strokeWidth={1} />,
            title: "4. Опора в партнерстве",
            text: "Театральные техники и ролевые модели. Учимся взаимодействовать в паре открыто, без манипуляций и страха близости."
        }
    ]

    return (
        <Section id="methodology" className="relative bg-[#FCFBF9] border-t border-[#E0DDD8]/50 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/photo/abstract_arch_bg_1773143300049.png"
                    alt="Абстрактный архитектурный фон"
                    fill
                    className="object-cover opacity-[0.15] mix-blend-multiply"
                />
            </div>

            <Container size="default" className="relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">Инструментарий</p>
                    <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29] mb-6 leading-tight">
                        Интегративный метод: выстраиваем Систему 4 Опор вашей личности
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
                    <div className="w-full lg:w-1/2 flex justify-center py-8">
                        {/* THE CONCENTRIC CIRCLES VISUALIZATION */}
                        <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[400px] md:h-[400px] flex items-center justify-center">

                            {/* Layer 4: Partnership */}
                            <div className="group absolute inset-0 rounded-full border border-[#B89C81]/30 bg-[#B89C81]/[0.02] flex items-center justify-center transition-all duration-700 hover:border-[#B89C81]/60 hover:bg-[#B89C81]/5 cursor-pointer">
                                <div className="absolute top-[14%] right-[14%] translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm px-4 py-1.5 text-[10px] md:text-sm uppercase tracking-widest text-[#2C2A29] border border-[#E0DDD8] rounded-full shadow-sm whitespace-nowrap z-20 transition-all duration-300 group-hover:scale-105 group-hover:border-[#B89C81] group-hover:shadow-md">
                                    4. Партнерство
                                </div>
                            </div>

                            {/* Layer 3: World */}
                            <div className="group absolute w-[75%] h-[75%] rounded-full border border-[#B89C81]/40 bg-[#B89C81]/[0.04] flex items-center justify-center transition-all duration-700 hover:border-[#B89C81]/70 hover:scale-105 hover:bg-white/40 cursor-pointer">
                                <div className="absolute top-1/2 -right-6 md:-right-10 translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm px-4 py-1.5 text-[10px] md:text-sm uppercase tracking-widest text-[#2C2A29] border border-[#E0DDD8] rounded-full shadow-sm whitespace-nowrap z-20 transition-all duration-300 group-hover:border-[#B89C81] group-hover:shadow-md">
                                    3. Мир (границы)
                                </div>
                            </div>

                            {/* Layer 2: Family/Ancestors */}
                            <div className="group absolute w-[50%] h-[50%] rounded-full border border-[#B89C81]/60 bg-[#B89C81]/[0.06] flex items-center justify-center transition-all duration-700 hover:border-[#B89C81] hover:scale-110 hover:bg-white/60 cursor-pointer">
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-[#2C2A29] px-4 py-1.5 text-[10px] md:text-sm uppercase tracking-widest text-white rounded-full shadow-md whitespace-nowrap z-20 transition-all duration-300 group-hover:bg-[#B89C81]">
                                    2. Род (сепарация)
                                </div>
                            </div>

                            {/* Center / Layer 1: Self */}
                            <div className="group absolute w-[25%] h-[25%] rounded-full bg-gradient-to-br from-[#B89C81] to-[#9c8269] shadow-[0_0_20px_rgba(184,156,129,0.4)] flex items-center justify-center z-30 transition-all duration-500 hover:scale-110 hover:shadow-[0_0_30px_rgba(184,156,129,0.6)] border-4 border-white cursor-pointer">
                                <span className="font-serif text-3xl md:text-4xl text-white relative z-10 transition-transform duration-300 group-hover:scale-110">Я</span>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-1/2 flex flex-col gap-4 md:gap-6 relative z-10 px-4">
                        {methods.map((method, idx) => (
                            <div key={idx} className="bg-white/70 backdrop-blur-md p-6 border border-[#E0DDD8]/50 border-l-2 border-l-[#E0DDD8] hover:border-l-[#B89C81] hover:bg-white/95 transition-all duration-300 shadow-sm hover:shadow-md group">
                                <h3 className="font-serif text-xl tracking-wide text-[#2C2A29] mb-3 flex items-center gap-4">
                                    <span className="text-[#B89C81] opacity-70 group-hover:opacity-100 transition-opacity">
                                        {method.icon}
                                    </span>
                                    {method.title}
                                </h3>
                                <p className="text-[#2C2A29]/70 font-light text-sm leading-relaxed pl-12">
                                    {method.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-16 flex justify-center">
                    <a href="#pricing" className="inline-block px-8 py-4 bg-white/80 backdrop-blur-sm border border-[#2C2A29] text-[#2C2A29] text-sm tracking-widest uppercase hover:bg-[#2C2A29] hover:text-white transition-all duration-300 font-medium">
                        Посмотреть форматы работы
                    </a>
                </div>
            </Container>
        </Section>
    )
}
