
import { Card, CardContent } from "@/components/ui/card";

export function TestCard() {
  return (
    <Card className="h-full flex flex-col">
      <CardContent className="flex-1 flex items-center justify-center p-6">
        <p className="text-gray-500 dark:text-gray-400">Test Card - Empty</p>
      </CardContent>
    </Card>
  );
}
