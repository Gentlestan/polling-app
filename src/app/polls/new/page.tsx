import { PollForm } from "@/components/poll-form"

export default function NewPollPage() {
  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Create a New Poll</h1>
      <PollForm />
    </div>
  )
}
