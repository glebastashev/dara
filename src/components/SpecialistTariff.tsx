"use client"

import Link from "next/link"
import { Container, Section } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"

export function SpecialistTariff() {
    return (
        <Section className="bg-[#2C2A29] text-[#FCFBF9]">
            <Container size="default">
                <div className="bg-white/5 border border-white/10 p-10 md:p-16 flex flex-col md:flex-row gap-10 items-center justify-between">

                    <div className="md:w-2/3">
                        <h2 className="font-serif text-3xl md:text-4xl text-[#B89C81] mb-6">
                            Вы психолог, коуч или помогающий практик?
                        </h2>
                        <p className="font-light text-lg leading-relaxed text-[#FCFBF9]/80">
                            Получите готовую методологию интеграции КПТ, ТОП и Психоанализа. Пройдите глубокую терапию сами и кратно усильте результаты своих клиентов в тарифе «Специалист».
                        </p>
                    </div>

                    <div className="md:w-1/3 flex justify-center md:justify-end w-full">
                        <Link href="/pro" className="w-full md:w-auto">
                            <Button
                                className="bg-[#B89C81] text-[#2C2A29] hover:bg-[#A38A70] w-full"
                                size="lg"
                            >
                                Узнать подробности ↗
                            </Button>
                        </Link>
                    </div>

                </div>
            </Container>
        </Section>
    )
}
