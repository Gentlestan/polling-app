import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function PollCard({ title, description }: { title: string; description: string }) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600">{description}</p>
      </CardContent>
    </Card>
  )
}
