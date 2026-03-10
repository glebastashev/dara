"use client"

import { Container, Section } from "@/components/ui/Container"

export function GroupBenefits() {
    const benefits = [
        {
            title: "Зеркальные нейроны",
            text: "Вы видите свои «слепые зоны» через истории других.",
        },
        {
            title: "Безопасный полигон",
            text: "Отношения не лечатся в одиночестве. Здесь вы прямо на созвонах отрабатываете навыки коммуникации с другими участниками.",
        },
        {
            title: "Выход из изоляции",
            text: "Коллективный опыт принятия убирает токсичное чувство «со мной что-то не так».",
        }
    ]

    return (
        <Section className="bg-[#2C2A29] text-[#FCFBF9]">
            <Container size="default">
                <div className="flex flex-col md:flex-row gap-12 lg:gap-24 items-center">

                    <div className="md:w-1/2">
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight mb-8">
                            Почему групповой формат в <span className="text-[#B89C81]">3 раза быстрее</span> личной терапии?
                        </h2>
                        <div className="w-24 h-[1px] bg-[#B89C81] hidden md:block" />
                    </div>

                    <div className="md:w-1/2 flex flex-col gap-8">
                        {benefits.map((benefit, idx) => (
                            <div key={idx} className="flex gap-6 items-start group">
                                <div className="font-serif text-3xl font-light text-[#8D8276] group-hover:text-[#B89C81] transition-colors">
                                    0{idx + 1}
                                </div>
                                <div>
                                    <h3 className="uppercase tracking-widest text-[#B89C81] text-sm mb-2 font-medium">
                                        {benefit.title}
                                    </h3>
                                    <p className="font-light text-[#FCFBF9]/80 leading-relaxed">
                                        {benefit.text}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </Container>
        </Section>
    )
}
