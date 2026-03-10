"use client"

import { Container, Section } from "@/components/ui/Container"
import Image from "next/image"

export function ForWho() {
    const audiences = [
        {
            image: "/блоки/Gemini_Generated_Image_5gkshq5gkshq5gks.png",
            title: "Для тех, кто в поиске",
            text: "Постоянно попадаете «не на тех», боитесь близости или пережили расставание и боитесь его повторения. Научитесь выбирать партнера из самоценности, а не из дефицита."
        },
        {
            image: "/блоки/Gemini_Generated_Image_j7gmzvj7gmzvj7gm.png",
            title: "Для тех, кто в отношениях",
            text: "Чувствуете холод, застряли в созависимости или ссоритесь по одному и тому же сценарию. Хотите экологично перестроить фундамент пары и вернуть близость без манипуляций."
        },
        {
            image: "/блоки/Gemini_Generated_Image_s4wkccs4wkccs4wk.png",
            title: "Для тех, кто разочарован",
            text: "Кажется, что «нормальных уже не осталось», а все попытки построить крепкий союз заканчиваются выгоранием. Поможем вернуть доверие к себе и противоположному полу."
        },
        {
            image: "/блоки/Screenshot 2026-03-10 at 18.37.53.png",
            title: "Для профи и специалистов",
            text: "Психологи, коучи, телесные терапевты. Те, кто хочет получить твердую методологию работы со сценариями, научиться интегрировать КПТ и психоанализ в свою практику."
        }
    ]

    return (
        <Section id="for-who" className="bg-[#EFECE6] border-y border-[#E0DDD8]">
            <Container size="default">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">Кому подойдет программа</p>
                    <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29]">
                        Для кого эта группа?
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 hover:-translate-y-1">
                    {audiences.map((item, idx) => (
                        <div key={idx} className="bg-white border border-[#E0DDD8] hover:border-[#B89C81] transition-all duration-300 relative shadow-sm hover:shadow-md flex flex-col overflow-hidden group">
                            <div className="relative w-full aspect-square overflow-hidden border-b border-[#E0DDD8]/50">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700 scale-[1.15] group-hover:scale-[1.20]"
                                />
                            </div>
                            <div className="p-6 md:p-8 flex flex-col flex-grow">
                                <h3 className="font-serif text-xl tracking-wide text-[#2C2A29] mb-4">
                                    {item.title}
                                </h3>
                                <p className="text-[#2C2A29]/80 font-light text-sm leading-relaxed mt-auto">
                                    {item.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    )
}
