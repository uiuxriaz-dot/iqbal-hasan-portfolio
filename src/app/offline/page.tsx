import { Fallback } from "@/sections/shared/fallback";
import { Button } from "@/components/ui/button";

export const metadata = { title: "You’re offline", robots: { index: false } };

export default function Offline() {
  return (
    <Fallback code="OFF" title="You’re offline right now." body="Check your connection and try again. Everything you’ve already opened is still here.">
      <Button href="/">Try again</Button>
    </Fallback>
  );
}
