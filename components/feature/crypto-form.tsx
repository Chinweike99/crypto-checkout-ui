"use client"

import * as React from "react"
import { useForm, Controller } from "react-hook-form"
import { ArrowDown, Wallet, RefreshCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs } from "@/components/ui/tabs"
import { SearchableSelect, type SelectOption } from "@/components/ui/searchable-select"
import { cn } from "@/lib/utils"

// Mock Data
const PAY_CURRENCIES: SelectOption[] = [
    { id: "ETH", label: "ETH", subLabel: "Ethereum", icon: <img src="/images/eth.png" alt="ETH" className="h-6 w-6" /> },
    { id: "USDT-CELO", label: "USDT - CELO", subLabel: "Tether on Celo", icon: <img src="/images/usdt-celo.png" alt="USDT Celo" className="h-6 w-6" /> },
    { id: "USDT-TON", label: "USDT - TON", subLabel: "Tether on TON", icon: <img src="/images/usdt-Ton.png" alt="USDT TON" className="h-6 w-6" /> },
    { id: "USDT-BNB", label: "USDT - BNB", subLabel: "Tether on BNB", icon: <img src="/images/usdt-bnb.png" alt="USDT BNB" className="h-6 w-6" /> },
]

const RECEIVE_CURRENCIES: SelectOption[] = [
    { id: "NGN", label: "NGN", subLabel: "Nigerian Naira", icon: <img src="/images/nigeria.png" alt="NGN" className="h-6 w-6 rounded-full object-cover" /> },
    { id: "USD", label: "USD", subLabel: "US Dollar", icon: <img src="/images/us-flag.png" alt="USD" className="h-6 w-6 rounded-full object-cover" /> },
    { id: "EURO", label: "EURO", subLabel: "Euro", icon: <img src="/images/euro-flag.png" alt="EURO" className="h-6 w-6 rounded-full object-cover" /> },
]

const WALLETS: SelectOption[] = [
    {
        id: "metamask",
        label: "Metamask",
        icon: <img src="/images/metmask.png" alt="Metamask" className="h-6 w-6" />
    },
    {
        id: "rainbow",
        label: "Rainbow",
        icon: <img src="/images/rainbow.png" alt="Rainbow" className="h-6 w-6" />
    },
    {
        id: "walletconnect",
        label: "WalletConnect",
        icon: <img src="/images/walletconnect.png" alt="WalletConnect" className="h-6 w-6" />
    },
    {
        id: "other",
        label: "Other Crypto Wallets (Binance, Conibase, Bybit etc)",
        icon: <img src="/images/others.png" alt="Others" className="h-5 w-5" />
    }
]

const TABS = [
    { id: "crypto-to-cash", label: "Crypto to cash" },
    { id: "cash-to-crypto", label: "Cash to crypto" },
    { id: "crypto-loan", label: "Crypto to fiat loan" },
]

type FormData = {
    amountPay: string
    currencyPay: string
    amountReceive: string
    currencyReceive: string
    paymentMethod: string
    wallet: string
}

export function CryptoForm() {
    const [activeTab, setActiveTab] = React.useState("crypto-to-cash")
    const { control, register, watch, setValue, handleSubmit } = useForm<FormData>({
        defaultValues: {
            amountPay: "1.00",
            currencyPay: "ETH",
            amountReceive: "1.00",
            currencyReceive: "NGN",
            paymentMethod: "",
            wallet: "",
        },
    })

    const amountPay = watch("amountPay")

    const onSubmit = (data: FormData) => {
        console.log("Form Submitted:", { ...data, activeTab })
    }

    const renderWalletOption = (option: SelectOption) => (
        <div className="flex items-center gap-3 w-full py-1">
            {option.icon}
            <span className={cn("font-medium text-[#013941]", option.id === 'other' ? "text-sm" : "text-base")}>
                {option.label}
            </span>
        </div>
    )

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#2C2C2C] p-4 font-sans">
            <Card className="relative w-full max-w-[640px] min-h-[758px] overflow-visible border border-gray-200 rounded-[30px] bg-white p-4 md:p-12">
                {/* Floating Header Tabs - Visual trick to have them seemingly outside or just top */}
                <div className="mb-8 flex justify-center">
                    <Tabs
                        tabs={TABS}
                        activeTab={activeTab}
                        onChange={setActiveTab}
                        className="bg-gray-50 shadow-inner"
                    />
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* You Pay Section */}
                    <div className="relative rounded-3xl border border-gray-200 bg-white p-5 transition-all hover:border-gray-200">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-500">You pay</label>
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <Input
                                        {...register("amountPay")}
                                        type="number"
                                        placeholder="0.00"
                                        className="border-none p-0 text-2xl sm:text-3xl shadow-none focus-visible:ring-0"
                                    />
                                </div>
                                <div className="shrink-0">
                                    <Controller
                                        control={control}
                                        name="currencyPay"
                                        render={({ field }) => (
                                            <div className="flex justify-end">
                                                <SearchableSelect
                                                    options={PAY_CURRENCIES}
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    placeholder="Currency"
                                                    variant="pill"
                                                    className="w-auto"
                                                />
                                            </div>
                                        )}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* You Receive Section */}
                    <div className="relative rounded-3xl border border-gray-200 bg-white p-5 transition-all hover:border-gray-200">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-500">You receive</label>
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <Input
                                        {...register("amountReceive")}
                                        type="number"
                                        readOnly
                                        placeholder="0.00"
                                        className="border-none p-0 text-2xl sm:text-3xl shadow-none focus-visible:ring-0 text-gray-700"
                                    />
                                </div>
                                <div className="shrink-0">
                                    <Controller
                                        control={control}
                                        name="currencyReceive"
                                        render={({ field }) => (
                                            <div className="flex justify-end">
                                                <SearchableSelect
                                                    options={RECEIVE_CURRENCIES}
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    placeholder="Currency"
                                                    variant="pill"
                                                    className="w-auto"
                                                />
                                            </div>
                                        )}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Payment Method Section */}
                    <div className="space-y-4 pt-2">
                        <div>
                            <Controller
                                control={control}
                                name="paymentMethod"
                                render={({ field }) => (
                                    <SearchableSelect
                                        label="Pay from"
                                        options={WALLETS}
                                        value={field.value}
                                        onChange={field.onChange}
                                        placeholder="Select an option"
                                        className="w-full"
                                        renderOption={renderWalletOption}
                                    />
                                )}
                            />
                        </div>

                        <div>
                            <Controller
                                control={control}
                                name="wallet"
                                render={({ field }) => (
                                    <SearchableSelect
                                        label="Pay to"
                                        options={WALLETS} // Assuming wallets for pay to as well
                                        value={field.value}
                                        onChange={field.onChange}
                                        placeholder="Select an option"
                                        className="w-full"
                                        renderOption={renderWalletOption}
                                    />
                                )}
                            />
                        </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full text-lg font-semibold bg-[#013941] hover:bg-[#00282b] py-6 rounded-full mt-4">
                        Convert now
                    </Button>

                </form>
            </Card>
        </div>
    )
}
