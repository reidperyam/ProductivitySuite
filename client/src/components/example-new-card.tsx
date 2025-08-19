
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Example of a new card component
export function ExampleNewCard() {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Example Card
        </h4>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-center items-center p-6">
        <p className="text-gray-500 dark:text-gray-400 text-center mb-4">
          This is an example of how to create a new card
        </p>
        <Button variant="outline" size="sm">
          Action Button
        </Button>
      </CardContent>
    </Card>
  );
}

/*
To add this card to the layout, you would:

1. Import the card configuration helpers:
   import { createCard, CARD_SIZES } from '@/lib/card-config';

2. Add the component to the switch statement in home.tsx:
   case 'example':
     return <ExampleNewCard />;

3. Add it to the default layout in use-draggable-layout.tsx:
   { id: 'example', component: 'example', title: 'Example Card', size: CARD_SIZES.medium }

Or use the helper function:
   createCard('example', 'example', 'Example Card', 'large')

Available size presets:
- small: 1x3 columns/rows
- medium: 1x4 columns/rows  
- large: 2x4 columns/rows
- tall: 1x6 columns/rows
- extraTall: 1x8 columns/rows
- wide: 3x3 columns/rows
- hero: 2x6 columns/rows

For custom sizes, use createCustomCard:
   createCustomCard('example', 'example', 'Example Card', 2, 5)
*/</new_str>
