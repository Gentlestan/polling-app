"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      {/* Left side - brand */}
      <Link href="/" className="text-lg font-bold">
        Polling App
      </Link>

      {/* Right side - nav links */}
      <div className="space-x-4">
        <Link href="/polls">Polls</Link>
        <Link href="/create">Create Poll</Link>

        {/* 👇 Login button routes to /login */}
        <Link href="/login">
          <Button variant="outline">Login</Button>
        </Link>
      </div>
    </nav>
  )
}
