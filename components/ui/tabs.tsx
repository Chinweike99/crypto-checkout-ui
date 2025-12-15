"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface TabsProps {
    tabs: { id: string; label: string }[]
    activeTab: string
    onChange: (id: string) => void
    className?: string
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
    return (
        <div className={cn("flex flex-wrap justify-center rounded-[2rem] bg-gray-100", className)}>
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => onChange(tab.id)}
                    className={cn(
                        "rounded-full px-4 py-2 text-sm font-medium transition-all",
                        activeTab === tab.id
                            ? "bg-[#013941] text-white"
                            : "text-gray-500 hover:text-gray-900"
                    )}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    )
}
