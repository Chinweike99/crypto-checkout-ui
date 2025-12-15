"use client"

import * as React from "react"
import { Search, ChevronDown, Check } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SelectOption {
    id: string
    label: string
    subLabel?: string
    icon?: React.ReactNode
}

interface SearchableSelectProps {
    options: SelectOption[]
    value?: string
    onChange: (value: string) => void
    placeholder?: string
    label?: string
    className?: string
    variant?: "default" | "pill"
    renderOption?: (option: SelectOption) => React.ReactNode
}

export function SearchableSelect({
    options,
    value,
    onChange,
    placeholder = "Select an option",
    label,
    className,
    variant = "default",
    renderOption,
}: SearchableSelectProps) {
    const [isOpen, setIsOpen] = React.useState(false)
    const [search, setSearch] = React.useState("")
    const containerRef = React.useRef<HTMLDivElement>(null)

    const selectedOption = options.find((opt) => opt.id === value)

    const filteredOptions = options.filter((option) =>
        option.label.toLowerCase().includes(search.toLowerCase()) ||
        option.subLabel?.toLowerCase().includes(search.toLowerCase())
    )

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
        <div className={cn("relative w-full", className)} ref={containerRef}>
            {label && (
                <label className="mb-2 block text-sm font-bold text-[#013941]">
                    {label}
                </label>
            )}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "flex w-full items-center justify-between  transition-colors focus:outline-none ",
                    variant === "default" && "rounded-full border border-gray-200 bg-white px-5 py-3.5 text-left hover:bg-gray-50",
                    variant === "pill" && "rounded-full bg-[#f3f4f6] px-3 py-1.5 text-sm border border-gray-200 font-semibold hover:bg-[#e5e7eb] min-w-[110px]"
                )}
            >
                <span className={cn("block truncate", !selectedOption && "text-[#013941] text-sm")}>
                    {selectedOption ? (
                        <div className="flex items-center gap-2 ">
                            {variant === "pill" && selectedOption.icon}
                            <span className="font-bold text-[#013941]">{selectedOption.label}</span>
                            {/* Pill variant usually hides sublabel in trigger to save space, or keeps it minimal */}
                        </div>
                    ) : (
                        placeholder
                    )}
                </span>
                <ChevronDown className={cn("text-gray-400 opacity-70", variant === "pill" ? "h-4 w-4 ml-1" : "h-5 w-5")} aria-hidden="true" />
            </button>

            {isOpen && (
                <div className={cn(
                    "absolute z-20 mt-2 w-fulloverflow-hidden bg-white ring-1 ring-black/5 border border-gray-200",
                    variant === "pill" ? "min-w-[280px] sm:min-w-[320px] border border-gray-200 right-0 rounded-3xl p-3 origin-top-right accent-transparent" : "w-[90%] left-1/2 -translate-x-1/2 rounded-2xl max-h-96 p-1.5"
                )}>
                    <div className={cn("p-2", variant !== "pill" && " ")}>
                        <div className="relative ">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500 " />
                            <input
                                type="text"
                                className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-9 pr-4 text-sm font-medium text-[#013941] outline-none placeholder:font-normal placeholder:text-gray-400"
                                placeholder="Search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                autoFocus
                            />
                        </div>
                    </div>
                    <ul className="max-h-60 overflow-auto py-1 px-1 no-scrollbar">
                        {filteredOptions.length === 0 ? (
                            <li className="px-4 py-3 text-center text-sm text-gray-500">
                                No results found
                            </li>
                        ) : (
                            filteredOptions.map((option) => (
                                <li
                                    key={option.id}
                                    className={cn(
                                        "relative cursor-pointer select-none rounded-xl px-3 py-2 transition-colors hover:bg-gray-50 ",
                                        option.id === value && "bg-gray-100 "
                                    )}
                                    onClick={() => {
                                        onChange(option.id)
                                        setIsOpen(false)
                                        setSearch("")
                                    }}
                                >
                                    {renderOption ? (
                                        renderOption(option)
                                    ) : (
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3 ">
                                                {/* Icon container styling per screenshot */}
                                                {option.icon && (
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                                                        {option.icon}
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="font-semibold text-[#013941] text-sm">{option.label}</p>
                                                    {/* {option.subLabel && (
                                                        <p className="text-xs font-semibold text-gray-400">{option.subLabel}</p>
                                                    )} */}
                                                </div>
                                            </div>
                                            {/* {option.id === value && (
                                                // <Check className="h-4 w-4 text-[#003B3F]" />
                                            )} */}
                                        </div>
                                    )}
                                </li>
                            ))
                        )}
                    </ul>
                </div>
            )}
        </div>
    )
}
