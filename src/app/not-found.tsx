import { Fallback } from "@/sections/shared/fallback";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Fallback code="404" title="This page wandered off." body="The link may be old or mistyped. Let’s get you back to something useful.">
      <Button href="/">Back to home</Button>
      <Button href="/work" variant="outline-dark">See my work</Button>
    </Fallback>
  );
}
