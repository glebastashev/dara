"use client"

import Image from "next/image"
import { Container, Section } from "@/components/ui/Container"

export function AboutAuthor() {
    return (
        <Section id="author" className="bg-[#EFECE6] border-t border-[#E0DDD8] overflow-hidden">
            <Container size="lg">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    {/* Image Side */}
                    <div className="lg:col-span-5 relative">
                        <div className="absolute top-4 -left-4 w-full h-full border border-[#B89C81] z-0" />
                        <div className="relative z-10 w-full aspect-[4/5] bg-white shadow-xl overflow-hidden">
                            <Image
                                src="/photo/photo_2026-03-10 11.16.25.jpeg"
                                alt="Дара Десятова в работе"
                                fill
                                className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-[1500ms]"
                            />
                        </div>
                    </div>

                    {/* Text Side */}
                    <div className="lg:col-span-7 lg:pl-8">
                        <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">Об авторе</p>
                        <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29] mb-10 leading-snug">
                            Дара Десятова — ваш проводник в мир здоровых отношений.
                        </h2>

                        <div className="flex flex-col gap-8">
                            <div className="flex gap-6 items-start">
                                <div className="w-12 h-[1px] bg-[#B89C81] mt-3 shrink-0" />
                                <div>
                                    <h3 className="font-serif text-xl text-[#2C2A29] mb-2">Клинический психолог</h3>
                                    <p className="text-[#2C2A29]/70 font-light leading-relaxed">
                                        8 лет практики, супервизор. Обучает группы до 150 коллег-психологов. Спикер проекта «Лидеры России» (аудитория 400+).
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-6 items-start">
                                <div className="w-12 h-[1px] bg-[#B89C81] mt-3 shrink-0" />
                                <div>
                                    <h3 className="font-serif text-xl text-[#2C2A29] mb-2">Мастер коммуникации</h3>
                                    <p className="text-[#2C2A29]/70 font-light leading-relaxed">
                                        Дипломированный лингвист и профессиональный режиссер (окончила ГИТИС, 1736 часов).
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-6 items-start bg-white/50 p-6 border-l-2 border-[#B89C81]">
                                <div>
                                    <h3 className="font-serif text-xl text-[#2C2A29] mb-2">Личный путь</h3>
                                    <p className="text-[#2C2A29]/70 font-light leading-relaxed italic">
                                        Вышла из абьюзивного брака с зависимым партнером, создала свою систему и сейчас находится в счастливом здоровом союзе.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10">
                            <a href="#pricing" className="inline-block border-b border-[#B89C81] text-[#2C2A29] hover:text-[#B89C81] transition-colors pb-1 text-sm tracking-widest uppercase">
                                Выбрать формат работы →
                            </a>
                        </div>
                    </div>

                </div>
            </Container>
        </Section>
    )
}
