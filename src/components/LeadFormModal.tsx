"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/Button"

interface FormValues {
    name: string;
    contact: string;
}

export function LeadFormModal({ onClose }: { onClose: () => void }) {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { register, handleSubmit, formState: { errors } } = useForm<FormValues>()

    const onSubmit = async (data: FormValues) => {
        setIsSubmitting(true)

        // Simulate API call for form submission
        await new Promise(resolve => setTimeout(resolve, 800))
        console.log("Form submitted: ", data)

        // Redirect to Telegram as requested
        window.location.href = "https://t.me/Dara_TsvetkovaTolbina"
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">

            {/* Click outside to close */}
            <div className="absolute inset-0" onClick={onClose} />

            <div className="relative w-full max-w-md bg-[#FCFBF9] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-500">

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-[#E0DDD8]">
                    <h3 className="font-serif text-2xl text-[#2C2A29]">Запись на диагностику</h3>
                    <button
                        onClick={onClose}
                        className="p-2 text-[#2C2A29]/50 hover:text-[#2C2A29] transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-8">
                    <p className="text-[#2C2A29]/70 font-light text-sm mb-6">
                        Заполните форму ниже. После отправки мы свяжемся с вами в Telegram для выбора времени.
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                        <div className="space-y-2">
                            <label htmlFor="name" className="text-xs uppercase tracking-widest text-[#2C2A29]">Ваше Имя</label>
                            <input
                                id="name"
                                {...register("name", { required: "Имя обязательно" })}
                                className="w-full h-12 bg-white border border-[#E0DDD8] px-4 focus:outline-none focus:border-[#B89C81] focus:ring-1 focus:ring-[#B89C81] transition-all font-light"
                                placeholder="Дара"
                            />
                            {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="contact" className="text-xs uppercase tracking-widest text-[#2C2A29]">Telegram или Номер телефона</label>
                            <input
                                id="contact"
                                {...register("contact", { required: "Оставьте контакт для связи" })}
                                className="w-full h-12 bg-white border border-[#E0DDD8] px-4 focus:outline-none focus:border-[#B89C81] focus:ring-1 focus:ring-[#B89C81] transition-all font-light"
                                placeholder="@username или +7 (999) 000-00-00"
                            />
                            {errors.contact && <span className="text-red-500 text-xs">{errors.contact.message}</span>}
                        </div>

                        <Button
                            type="submit"
                            className="w-full mt-4 bg-[#B89C81] text-white hover:bg-[#A38A70]"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Отправить и перейти в Telegram"}
                        </Button>

                    </form>

                    <p className="text-center text-[10px] text-[#2C2A29]/40 mt-6 uppercase tracking-widest leading-relaxed">
                        Нажимая на кнопку, вы соглашаетесь с Политикой конфиденциальности. Вы получите бонус в личной переписке.
                    </p>
                </div>

            </div>
        </div>
    )
}
