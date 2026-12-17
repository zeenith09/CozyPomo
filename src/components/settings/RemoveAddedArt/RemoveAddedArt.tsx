import { Fieldset } from "../Fieldset/Fieldset";
import { Button } from "@/components/ui/Button/Button";

type RemoveAddedArtProps = { hasArt: boolean; onClearArt: () => void };

export function RemoveAddedArt({ hasArt, onClearArt }: RemoveAddedArtProps) {
  if (!hasArt) return null;

  return (
    <Fieldset legend="Saved art">
      <Button onClick={onClearArt}>Remove added art</Button>
    </Fieldset>
  );
}
