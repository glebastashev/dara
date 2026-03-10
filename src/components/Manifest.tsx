"use client"

import { Container, Section } from "@/components/ui/Container"

export function Manifest() {
    return (
        <Section className="bg-[#FCFBF9] py-32">
            <Container size="sm">
                <div className="relative border-y border-[#B89C81] py-16 px-4 md:px-12 text-center">

                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FCFBF9] px-6">
                        <span className="text-[#B89C81] text-xs font-medium tracking-[0.2em] uppercase">
                            Манифест
                        </span>
                    </div>

                    <h2 className="font-serif text-3xl md:text-4xl text-[#2C2A29] mb-8">
                        Мое главное обещание вам.
                    </h2>

                    <p className="font-serif text-xl md:text-2xl text-[#2C2A29] font-light leading-relaxed italic">
                        Как в притче про человека и удочку: я не обещаю, что принесу к вашим дверям корзины, полные чудесных фруктов (поклонников, повышений, идеальных партнеров). Но я точно дам вам в руки <strong className="font-medium">удочку</strong> — твердые навыки. И вы сможете сами взрастить отношения с собой, близкими и всем этим потрясающим миром, опираясь на свой настроенный внутренний компас.
                    </p>

                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-[#FCFBF9] px-6">
                        <span className="font-serif text-3xl text-[#B89C81] font-light">
                            — Дара
                        </span>
                    </div>

                </div>
            </Container>
        </Section>
    )
}
