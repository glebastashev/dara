"use client"

import { useState } from "react"
import Image from "next/image"
import { Container, Section } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"
import { Play } from "lucide-react"

export function VSLPlayer() {
    const [modalOpen, setModalOpen] = useState(false)

    return (
        <>
            <Section id="vsl" className="bg-[#FCFBF9] border-t border-[#E0DDD8]/50">
                <Container size="default">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="font-serif text-3xl md:text-4xl text-[#2C2A29] mb-6">
                            Видео-разбор: Как работает Система «4 Опор» и 3 фундаментов в отношениях.
                        </h2>
                        <p className="text-base text-[#2C2A29]/80 leading-relaxed">
                            В этом видео клинический психолог Дара Десятова доказывает, что здоровые отношения — это навык. Вы узнаете:
                        </p>
                    </div>

                    {/* Video Player Mockup */}
                    <div className="relative w-full max-w-4xl mx-auto aspect-video bg-[#EFECE6] rounded-sm overflow-hidden group cursor-pointer shadow-lg mb-12" onClick={() => setModalOpen(true)}>
                        <Image
                            src="/photo/vsl_thumbnail_1773143284284.png"
                            alt="Видео-разбор: Архитектура функциональных отношений"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {/* Decorative dark overlay to make play button pop */}
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500" />

                        {/* Decorative lines inside the player */}
                        <div className="absolute inset-0 border-[1px] border-white/20 m-4 pointer-events-none" />

                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-20 h-20 md:w-24 md:h-24 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-[#B89C81] transition-all duration-500">
                                <Play className="w-8 h-8 md:w-10 md:h-10 text-[#2C2A29] group-hover:text-white ml-2 transition-colors duration-500" />
                            </div>
                        </div>

                        <div className="absolute bottom-6 left-8 right-8 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <p className="text-white font-medium bg-black/50 backdrop-blur-md px-4 py-2 text-sm rounded-sm">Смотреть видео-разбор (12:45)</p>
                        </div>
                    </div>

                    {/* Button under Video */}
                    <div className="flex flex-col items-center gap-4 text-center">
                        <Button size="lg" className="w-full md:w-auto hover:scale-105 transition-transform" onClick={() => setModalOpen(true)}>
                            Записаться на диагностику
                        </Button>
                        <p className="text-xs font-medium uppercase tracking-widest text-[#B89C81]">
                            Осталось 6 из 15 бесплатных мест в этом месяце
                        </p>
                    </div>
                </Container>
            </Section>

            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </>
    )
}
