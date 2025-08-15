import type React from "react"
import { ThemeProvider } from "@/components/theme-provider"
import Sidebar from "@/components/Sidebar"



export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-100/80 bg-[#070e1d]">
      <div className="flex">

         <div className="w-64 bg-gradient-to-b from-d3-dark-blue to-d3-darker-blue text-white min-h-screen p-4">
            <Sidebar />
         </div>

         <div className="flex-1 p-6">
            {children}
         </div>
      </div>
    </div>
  )
}
