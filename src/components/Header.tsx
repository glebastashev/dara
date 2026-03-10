"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/ui/Container"
import { Menu, X } from "lucide-react"

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navLinks = [
        { name: "Видео", href: "#vsl" },
        { name: "О методе", href: "#methodology" },
        { name: "Об авторе", href: "#author" },
        { name: "Результаты", href: "#cases" },
    ]

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
                }`}
        >
            <Container size="xl" className="flex items-center justify-between">
                {/* Logo */}
                <div className="flex-shrink-0">
                    <a href="#" className="font-serif text-xl font-medium tracking-wide">
                        ДАРА ДЕСЯТОВА
                    </a>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center space-x-6 lg:space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-xs uppercase tracking-widest text-[#2C2A29]/70 hover:text-[#B89C81] transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Action Button & Mobile Toggle */}
                <div className="flex items-center gap-4">
                    <Link href="/pro" className="hidden md:inline-flex">
                        <Button variant="outline" size="sm" className="border-[#2C2A29] text-[10px]">
                            Обучение для профи ↗
                        </Button>
                    </Link>
                    <button
                        className="lg:hidden p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </Container>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 right-0 bg-[#FCFBF9] border-t border-[#E0DDD8] shadow-lg p-6 flex flex-col gap-6">
                    <nav className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm uppercase tracking-widest text-[#2C2A29] hover:text-[#B89C81]"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>
                    <Link href="/pro" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="outline" className="w-full justify-center">
                            Обучение для профи ↗
                        </Button>
                    </Link>
                </div>
            )}
        </header>
    )
}
