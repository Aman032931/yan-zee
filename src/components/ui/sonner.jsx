
"use client"

import { Toaster as Sonner, toast } from "sonner"

const Toaster = ({ ...props }) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast border-yz-border bg-white text-gray-800 shadow-lg rounded-xl",
          title: "text-gray-900 font-semibold",
          description: "text-gray-500",
          actionButton:
            "bg-brand-red-600 text-white hover:bg-brand-red-700",
          cancelButton:
            "bg-gray-100 text-gray-700 hover:bg-gray-200",
          success:
            "border-l-4 border-l-brand-red-600",
          error:
            "border-l-4 border-l-red-600",
          warning:
            "border-l-4 border-l-amber-500",
          info:
            "border-l-4 border-l-brand-red-600",
        },
      }}
      {...props}
    />
  )
}

export { Toaster, toast }
