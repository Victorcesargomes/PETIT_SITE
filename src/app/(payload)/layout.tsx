import '@payloadcms/next/css'
import './payload-admin.css'
import React from 'react'

export const metadata = {
  title: 'PetitCrochet Admin',
}

export default function PayloadLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
