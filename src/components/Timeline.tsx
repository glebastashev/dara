"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Container, Section } from "@/components/ui/Container"

export function Timeline() {
    const containerRef = useRef<HTMLDivElement>(null)
    const [mounted, setMounted] = useState(false)
    const [nodePoints, setNodePoints] = useState<{ x: number, y: number }[]>([])
    const nodeRefs = useRef<(HTMLDivElement | null)[]>([])

    // Update the precise coordinates of exactly where the dots are for our zigzag SVG
    useEffect(() => {
        setMounted(true);
        const updatePoints = () => {
            if (!containerRef.current) return;
            const parentRect = containerRef.current.getBoundingClientRect();

            const points = nodeRefs.current.map(node => {
                if (!node) return { x: 0, y: 0 };
                const rect = node.getBoundingClientRect();
                return {
                    x: rect.left - parentRect.left + rect.width / 2,
                    y: rect.top - parentRect.top + rect.height / 2
                };
            });
            setNodePoints(points);
        };

        // Small delay to ensure the DOM layout engine has finalized sizes
        const timeout = setTimeout(updatePoints, 100);
        window.addEventListener("resize", updatePoints);
        return () => {
            clearTimeout(timeout);
            window.removeEventListener("resize", updatePoints);
        };
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    })

    const weeks = [
        {
            num: 1,
            title: "Детекция «вирусов»",
            desc: "Научно-доказательный поиск ваших нейронных паттернов.",
        },
        {
            num: 2,
            title: "Самоидентификация",
            desc: "Возврат к себе настоящей, снятие чужих масок.",
        },
        {
            num: 3,
            title: "Тело и Тень",
            desc: "Возврат права на проявленность и здоровую агрессию (без чувства вины).",
        },
        {
            num: 4,
            title: "Киты честной коммуникации",
            desc: "Как выстраивать границы так, чтобы партнер не защищался от ваших слов, а слышал вас.",
        },
        {
            num: 5,
            title: "Отношения вдолгую",
            desc: "Как перевести страсть в глубокую поддержку во всех сферах (партнер, друзья, коллеги, родственники).",
        }
    ]

    // We have 5 items, so our progress stops are evenly distributed 0 to 1
    const pStops = weeks.map((_, i) => i / (weeks.length - 1));
    const hasPoints = nodePoints.length === weeks.length;

    // Map the scroll progress exactly to the dynamic X and Y values of the steps
    const dotX = useTransform(scrollYProgress, pStops, hasPoints ? nodePoints.map(p => p.x) : weeks.map(() => 0));
    const dotY = useTransform(scrollYProgress, pStops, hasPoints ? nodePoints.map(p => p.y) : weeks.map(() => 0));

    return (
        <Section id="timeline" className="bg-[#EFECE6] border-y border-[#E0DDD8]">
            <Container size="default">
                <div className="mb-12 md:mb-16 text-center">
                    <p className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase mb-4">Расписание</p>
                    <h2 className="font-serif text-3xl md:text-5xl text-[#2C2A29]">
                        5 шагов к архитектуре ваших отношений
                    </h2>
                </div>

                <div ref={containerRef} className="max-w-4xl mx-auto relative pt-8 pb-16">

                    {/* The dynamic zigzag path */}
                    {mounted && hasPoints && (
                        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-visible">
                            <defs>
                                <linearGradient id="zigZagGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#E0DDD8" stopOpacity="0.4" />
                                    <stop offset="50%" stopColor="#B89C81" stopOpacity="0.8" />
                                    <stop offset="100%" stopColor="#E0DDD8" stopOpacity="0.4" />
                                </linearGradient>
                                <filter id="thickGlow" x="-50%" y="-50%" width="200%" height="200%">
                                    <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                                    <feMerge>
                                        <feMergeNode in="blur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>
                            <polyline
                                points={nodePoints.map(p => `${p.x},${p.y}`).join(" ")}
                                fill="none"
                                stroke="url(#zigZagGlow)"
                                strokeWidth="3"
                                filter="url(#thickGlow)"
                                strokeLinecap="round"
                                strokeLinejoin="miter"
                            />
                        </svg>
                    )}

                    {/* Animated Elevator Dot that follows the exact zigzag path */}
                    {mounted && hasPoints && (
                        <motion.div
                            style={{ x: dotX, y: dotY }}
                            // Native negative margins to perfectly center the dot's coordinate origin
                            className="absolute top-0 left-0 w-10 h-10 md:w-16 md:h-16 -ml-[20px] -mt-[20px] md:-ml-[32px] md:-mt-[32px] rounded-full bg-white border-[4px] md:border-[6px] border-[#EFECE6] flex items-center justify-center shadow-[0_0_25px_rgba(184,156,129,0.5)] z-30"
                        >
                            <div className="w-3 h-3 md:w-5 md:h-5 rounded-full bg-[#B89C81] shadow-inner" />
                            <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10 pointer-events-none hidden md:block">
                                <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-t-[14px] border-l-transparent border-r-transparent border-t-[#B89C81]/40" />
                            </div>
                        </motion.div>
                    )}

                    {/* Timeline items wrapper */}
                    <div className="flex flex-col gap-6 md:gap-14">
                        {weeks.map((week, idx) => {
                            const isEven = idx % 2 === 0;
                            return (
                                <div key={idx} className={`relative z-10 flex flex-col items-start md:items-center w-full group ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>

                                    {/* Content Box - Glassmorphic and Premium */}
                                    <div className={`pl-[70px] md:pl-0 md:w-5/12 w-full ${isEven ? 'md:text-left md:pl-8 lg:pl-12' : 'md:text-right md:pr-8 lg:pr-12'}`}>
                                        <div className="bg-white/70 backdrop-blur-md p-6 md:p-8 shadow-[0_4px_25px_rgba(44,42,41,0.03)] border border-[#E0DDD8]/80 hover:border-[#B89C81] hover:bg-white/95 hover:shadow-[0_20px_40px_rgba(184,156,129,0.12)] transition-all duration-500 hover:-translate-y-1 rounded-2xl relative break-words overflow-hidden w-full">

                                            {/* Connector to line on Desktop (points directly towards the nodes) */}
                                            <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-16 lg:w-24 h-[1px] bg-gradient-to-r ${isEven ? 'from-[#E0DDD8] to-transparent -left-16 lg:-left-24' : 'from-transparent to-[#E0DDD8] -right-16 lg:-right-24'} group-hover:from-[#B89C81] group-hover:to-[#B89C81] transition-colors duration-500`} />

                                            <span className="text-xs uppercase tracking-[0.25em] text-[#B89C81] font-medium mb-3 block">
                                                Шаг {week.num}
                                            </span>
                                            <h3 className="font-serif text-xl md:text-2xl text-[#2C2A29] mb-3 group-hover:text-[#B89C81] transition-colors duration-300 leading-tight">
                                                {week.title}
                                            </h3>
                                            <p className="text-[#2C2A29]/80 font-light text-sm leading-relaxed max-w-full">
                                                {week.desc}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Small Static Node (Map Dot) forms the vertices of our Zigzag */}
                                    <div
                                        ref={(el) => { if (el) nodeRefs.current[idx] = el }}
                                        className={`absolute ${isEven ? 'md:left-[42%] left-[24px]' : 'md:left-[58%] left-[48px]'} -translate-x-1/2 w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#FCFBF9] border-2 border-[#E0DDD8] flex items-center justify-center z-10 transition-colors duration-500 group-hover:border-[#B89C81]`}
                                    >
                                        <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#E0DDD8] group-hover:bg-[#B89C81] transition-colors duration-500" />
                                    </div>

                                    {/* Empty Spacer */}
                                    <div className="hidden md:block md:w-5/12" />

                                </div>
                            )
                        })}
                    </div>
                </div>
            </Container>
        </Section>
    )
}
