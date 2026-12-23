'use client'

import type { ReactNode } from "react"
import dynamic from "next/dynamic"
import { ViewTracker } from "@/components/ViewTracker"

const SmoothScroll = dynamic(() => import("@/components/SmoothScroll"), { ssr: false })

export function Providers({ children }: { children: ReactNode }) {
    return (
        <>
            <SmoothScroll />
            <ViewTracker />
            {children}
        </>
    )
}
