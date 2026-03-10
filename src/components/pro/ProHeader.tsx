"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/ui/Container"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export function ProHeader() {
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
        { name: "Программа", href: "#structure" },
        { name: "Результаты", href: "#results" },
        { name: "Супервизор", href: "#author" },
        { name: "FAQ", href: "#faq" },
    ]

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
                }`}
        >
            <Container size="xl" className="flex items-center justify-between">
                {/* Logo */}
                <div className="flex-shrink-0">
                    <Link href="/" className="font-serif text-xl font-medium tracking-wide">
                        ДАРА ДЕСЯТОВА <span className="text-[#B89C81] text-sm ml-2 font-sans tracking-normal hidden md:inline-block">/ PRO</span>
                    </Link>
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
                    <Link href="/">
                        <Button variant="outline" size="sm" className="hidden md:inline-flex border-[#2C2A29] text-[10px]">
                            Вернуться на главную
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
                    <Link href="/" className="w-full">
                        <Button variant="outline" className="w-full justify-center">
                            Вернуться на главную
                        </Button>
                    </Link>
                </div>
            )}
        </header>
    )
}
