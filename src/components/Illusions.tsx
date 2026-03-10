"use client"

import { useState } from "react"
import { Container, Section } from "@/components/ui/Container"
import { motion } from "framer-motion"

const illusionsData = [
    {
        title: "Манипуляции и пикап",
        text: "Вы можете надеть маску «роковой богини». Но если внутри живет напуганная девочка, тело вас выдаст. Биологически доказано: когда мы врем себе, меняется химический состав пота. Мужчины считывают этот запах фальши на подсознании.",
    },
    {
        title: "Эзотерика и «Судьба»",
        text: "К. Юнг говорил: пока вы не в контакте с бессознательным, оно управляет вами, а вы называете это Судьбой. Судьба вас найдет, но без работы над собой это будет очередной абьюзер или нарцисс.",
    },
    {
        title: "«Токсичные» границы",
        text: "Вы научились говорить «НЕТ» и начали буквально кидаться своими границами в близких, разрушая семьи. Мы учим строить функциональные границы — как мосты, а не как заборы с колючей проволокой.",
    },
    {
        title: "Разговоры у психолога",
        text: "Вы всё понимаете головой, но в жизни ничего не меняется. Без практических действий и новых нейронных связей «забалтывание» проблемы работает лишь как временный костыль.",
    }
]

export function Illusions() {
    const [activeTab, setActiveTab] = useState(0)

    return (
        <Section id="illusions" className="bg-[#2C2A29] text-[#FCFBF9]">
            <Container size="default">
                <div className="mb-16 md:mb-20 text-center md:text-left">
                    <h2 className="font-serif text-3xl md:text-4xl text-[#FCFBF9] lg:w-2/3">
                        Почему «женские тренинги», магия и бесконечная терапия не дают результата?
                    </h2>
                </div>

                {/* Desktop View (Tabs) */}
                <div className="hidden md:grid grid-cols-12 gap-8 min-h-[300px]">
                    {/* Navigation */}
                    <div className="col-span-4 flex flex-col gap-2 border-l border-[#8D8276]/30 pl-4 py-2">
                        {illusionsData.map((tab, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveTab(idx)}
                                className={`text-left px-4 py-4 transition-all duration-300 ${activeTab === idx
                                        ? "text-[#FCFBF9] bg-[#8D8276]/10 font-medium translate-x-1"
                                        : "text-[#FCFBF9]/50 hover:text-[#FCFBF9]/80"
                                    }`}
                            >
                                <div className="font-serif text-base uppercase tracking-widest mb-1 items-center flex">
                                    {activeTab === idx && <span className="w-4 h-[1px] bg-[#B89C81] mr-3 inline-block" />}
                                    {tab.title}
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="col-span-8 relative flex items-center p-8 bg-white/5 backdrop-blur-sm border border-white/10">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                        >
                            <h3 className="font-serif text-2xl mb-6 text-[#B89C81]">{illusionsData[activeTab].title}</h3>
                            <p className="text-[#FCFBF9]/90 leading-relaxed text-lg font-light">
                                {illusionsData[activeTab].text}
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* Mobile View (Cards) */}
                <div className="flex md:hidden flex-col gap-6">
                    {illusionsData.map((item, idx) => (
                        <div key={idx} className="bg-white/5 border border-white/10 p-6 flex flex-col">
                            <h3 className="font-serif text-xl mb-4 text-[#B89C81] border-b border-white/10 pb-3">
                                {item.title}
                            </h3>
                            <p className="text-[#FCFBF9]/80 leading-relaxed font-light text-sm">
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    )
}
