"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Container, Section } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { LeadFormModal } from "@/components/LeadFormModal"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"

export function Cases() {
    const [modalOpen, setModalOpen] = useState(false)
    const [currentIndex, setCurrentIndex] = useState(0)

    const cases = [
        {
            avatar: "/photo/case_avatar_1_1773144430636.png",
            title: "Выход из абьюза и замужество",
            text: "Клиентка годами выбирала холодных и контролирующих партнеров. После проработки «Тени» и сепарации смогла уйти из разрушительной связи, встретила бережного мужчину и вышла замуж.",
        },
        {
            avatar: "/photo/case_avatar_2_1773144448388.png",
            title: "От соблазнения к близости",
            text: "Постоянно использовала манипуляции и стратегии «пикапа», но внутри чувствовала пустоту. Научилась быть уязвимой и обрела отношения, полные взаимной заботы и глубокой любви.",
        },
        {
            avatar: "/photo/case_avatar_3_1773144467989.png",
            title: "Возврат самоценности",
            text: "Пришла с запросом «я всегда недостаточно хороша для него». В терапии мы выстроили Опору на себя, после чего клиентка перестала доказывать свою значимость и партнер начал ценить её.",
        },
        {
            avatar: "/photo/case_avatar_4_1773144486188.png",
            title: "Защита границ без ссор",
            text: "Боялась конфликтов и терпела нарушение границ. Научилась спокойно говорить «нет», что кардинально изменило не только отношения с мужем, но и карьерный рост.",
        },
        {
            avatar: "/photo/case_avatar_1_1773144430636.png",
            title: "Сепарация в 23 года",
            text: "Девушка вышла из-под тотального контроля мамы, переехала и начала взрослую жизнь без чувства вины.",
        },
        {
            avatar: "/photo/case_avatar_3_1773144467989.png",
            title: "Исцеление базового доверия",
            text: "После тяжелого предательства не подпускала мужчин ближе вытянутой руки. Проработка 4 Опор помогла снова начать доверять и открыться для новых, экологичных отношений.",
        }
    ]

    const nextCard = () => setCurrentIndex((prev) => (prev + 1) % cases.length)
    const prevCard = () => setCurrentIndex((prev) => (prev - 1 + cases.length) % cases.length)

    const getPositionIndex = (idx: number) => {
        let diff = idx - currentIndex;
        // Adjust for seamless wrap around
        if (diff > cases.length / 2) diff -= cases.length;
        if (diff < -cases.length / 2) diff += cases.length;
        return diff;
    }

    return (
        <>
            <Section id="cases" className="bg-[#FCFBF9] overflow-hidden">
                <Container size="default">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">Кейсы</p>
                        <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29]">
                            Факты говорят громче слов
                        </h2>
                        <p className="mt-4 text-[#2C2A29]/70">Результаты моих клиенток:</p>
                    </div>

                    <div className="relative w-full h-[400px] flex items-center justify-center -mb-8">
                        <Quote className="absolute top-10 right-[15%] w-32 h-32 md:w-48 md:h-48 text-[#E0DDD8]/40 rotate-12 pointer-events-none" />

                        <div className="relative w-full max-w-lg h-full flex items-center justify-center">
                            <AnimatePresence>
                                {cases.map((cs, idx) => {
                                    const positionIndex = getPositionIndex(idx)
                                    // Limit rendering to +/- 2 to save performance and hide weird off-screen wraps
                                    if (Math.abs(positionIndex) > 2) return null;

                                    const isActive = positionIndex === 0;
                                    const scale = isActive ? 1 : positionIndex === 1 || positionIndex === -1 ? 0.85 : 0.7;
                                    const xOffset = positionIndex * 105; // 105% of self-width
                                    const zIndex = 30 - Math.abs(positionIndex);
                                    const opacity = isActive ? 1 : positionIndex === 1 || positionIndex === -1 ? 0.5 : 0;

                                    return (
                                        <motion.div
                                            key={idx}
                                            initial={false}
                                            animate={{
                                                x: `${xOffset}%`,
                                                scale: scale,
                                                opacity: opacity,
                                                zIndex: zIndex,
                                                filter: isActive ? "blur(0px)" : "blur(4px)",
                                            }}
                                            transition={{
                                                duration: 0.6,
                                                ease: [0.32, 0.72, 0, 1]
                                            }}
                                            className="absolute w-full px-4 sm:px-0 sm:w-[85%] md:w-full h-auto cursor-pointer"
                                            onClick={() => {
                                                if (positionIndex === 1) nextCard();
                                                if (positionIndex === -1) prevCard();
                                            }}
                                        >
                                            <div className={`p-8 md:p-10 bg-white/80 backdrop-blur-md rounded-2xl md:rounded-3xl border transition-colors duration-500 overflow-hidden relative shadow-[0_20px_50px_rgba(44,42,41,0.06)] ${isActive ? 'border-[#B89C81]/50 bg-white shadow-[0_30px_60px_rgba(184,156,129,0.15)]' : 'border-[#E0DDD8]/80 hover:border-[#B89C81]/30'}`}>

                                                <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-start sm:items-center mb-6 z-10 relative">
                                                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full overflow-hidden border-[3px] border-[#EFECE6] shadow-sm">
                                                        <Image src={cs.avatar} alt={cs.title} fill className="object-cover" />
                                                    </div>
                                                    <h3 className="font-serif text-xl sm:text-2xl tracking-wide text-[#2C2A29] leading-tight">{cs.title}</h3>
                                                </div>

                                                <p className="text-[#2C2A29]/80 font-light text-sm sm:text-base leading-relaxed relative z-10 w-full">
                                                    {cs.text}
                                                </p>

                                                {/* Decorative element for active card */}
                                                <div className={`absolute top-0 left-0 w-1 h-full transition-colors duration-500 ${isActive ? 'bg-[#B89C81]' : 'bg-transparent'}`} />
                                            </div>
                                        </motion.div>
                                    )
                                })}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Navigation Bar */}
                    <div className="flex justify-center items-center gap-6 mt-8 relative z-40">
                        <button
                            onClick={prevCard}
                            className="w-12 h-12 rounded-full border border-[#E0DDD8] bg-white flex items-center justify-center text-[#2C2A29]/50 hover:bg-[#B89C81] hover:text-white hover:border-[#B89C81] hover:shadow-[0_0_20px_rgba(184,156,129,0.3)] transition-all duration-300"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        <div className="flex gap-2">
                            {cases.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-2.5 rounded-full transition-all duration-500 ${currentIndex === idx ? 'bg-[#B89C81] w-8' : 'bg-[#E0DDD8] w-2.5 hover:bg-[#B89C81]/50'}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextCard}
                            className="w-12 h-12 rounded-full border border-[#E0DDD8] bg-white flex items-center justify-center text-[#2C2A29]/50 hover:bg-[#B89C81] hover:text-white hover:border-[#B89C81] hover:shadow-[0_0_20px_rgba(184,156,129,0.3)] transition-all duration-300"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="mt-14 mb-16 flex justify-center">
                        <Button size="lg" onClick={() => setModalOpen(true)}>
                            Хочу таких же результатов
                        </Button>
                    </div>
                </Container>
            </Section>

            {modalOpen && <LeadFormModal onClose={() => setModalOpen(false)} />}
        </>
    )
}
