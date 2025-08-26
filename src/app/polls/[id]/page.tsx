export default function PollDetailsPage({ params }: { params: { id: string } }) {
  return <h1 className="text-xl font-semibold">Poll Details for ID: {params.id}</h1>
}
