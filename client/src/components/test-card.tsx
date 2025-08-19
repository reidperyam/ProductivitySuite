
import { Card, CardContent } from "@/components/ui/card";

export function TestCard() {
  return (
    <Card className="h-full flex flex-col">
      <CardContent className="flex-1 flex flex-col items-center justify-center p-6">
        <p className="text-gray-500 dark:text-gray-400 text-center mb-2">Test Card</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 text-center">
          This card demonstrates the standardized sizing system
        </p>
      </CardContent>
    </Card>
  );
}
