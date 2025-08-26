import { PollCard } from "@/components/poll-card"

export default function PollsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Available Polls</h1>
      <PollCard title="Best Programming Language?" description="Vote for your favorite!" />
      <PollCard title="Frontend vs Backend?" description="Which do you prefer?" />
    </div>
  )
}
