"use client"

import { Container, Section } from "@/components/ui/Container"
import Image from "next/image"

export function ScienceBase() {
    const facts = [
        {
            image: "/photo/science_doc_1_1773143894058.png",
            title: "Антистресс-система",
            text: "Нейробиология подтверждает: контакт с близким человеком мгновенно снижает активность центра страха в мозге. Одиночество повышает уровень кортизола на 20%.",
        },
        {
            image: "/photo/science_doc_2_1773143910015.png",
            title: "Режим «Роста»",
            text: "Когда есть «безопасная база» (партнер), мозг перестает тратить 70% энергии на выживание и направляет ресурс в вашу карьеру и самореализацию.",
        },
        {
            image: "/photo/science_doc_3_1773143926197.png",
            title: "Секрет долголетия",
            text: "Гарвардское исследование (80 лет наблюдений) доказало: качество отношений в 50 лет — лучший предсказатель здоровья и ясного ума в 80 лет.",
        }
    ]

    return (
        <Section className="bg-[#FCFBF9] border-b border-[#E0DDD8]/50">
            <Container size="default">
                <div className="text-center max-w-3xl mx-auto mb-20 md:mb-24">
                    <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">Доказательная база</p>
                    <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29] leading-tight">
                        Отношения — это не роскошь, а ваша «биологическая прошивка»
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
                    {facts.map((fact, idx) => (
                        <div key={idx} className="relative z-10 w-full aspect-[4/5] rounded-sm shadow-md overflow-hidden group">
                            <Image
                                src={fact.image}
                                alt={fact.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Gradient Overlay for Text Readability */}
                            <div className="absolute inset-x-0 bottom-0 h-[85%] bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none transition-opacity duration-500 group-hover:opacity-90" />

                            <div className="absolute inset-0 border border-black/5 pointer-events-none" />

                            {/* Text Content Directly Over Image */}
                            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col justify-end">
                                <h3 className="font-serif font-semibold text-xl md:text-2xl text-white mb-3 leading-snug drop-shadow-lg">{fact.title}</h3>
                                <p className="text-sm md:text-base text-white/95 font-light leading-relaxed drop-shadow-md">
                                    {fact.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    )
}
