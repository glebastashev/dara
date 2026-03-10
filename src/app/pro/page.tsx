import { ProHeader } from "@/components/pro/ProHeader"
import { ProHero } from "@/components/pro/ProHero"
import { ProProblems } from "@/components/pro/ProProblems"
import { ProSolution } from "@/components/pro/ProSolution"
import { ProResults } from "@/components/pro/ProResults"
import { ProAuthor } from "@/components/pro/ProAuthor"
import { ProStructure } from "@/components/pro/ProStructure"
import { ProBenefits } from "@/components/pro/ProBenefits"
import { ProFinalCTA } from "@/components/pro/ProFinalCTA"
import { ProFAQ } from "@/components/pro/ProFAQ"

export const metadata = {
    title: "Обучение для профи | Дара Десятова",
    description: "Расширьте профессиональный арсенал и заберите готовую систему «4 опор» для гарантированных результатов ваших клиентов.",
}

export default function ProPage() {
    return (
        <main className="min-h-screen bg-[#FCFBF9] text-[#2C2A29] font-sans selection:bg-[#B89C81]/30">
            <ProHeader />
            <ProHero />
            <ProProblems />
            <ProSolution />
            <ProResults />
            <ProAuthor />
            <ProStructure />
            <ProBenefits />
            <ProFinalCTA />
            <ProFAQ />
        </main>
    )
}
