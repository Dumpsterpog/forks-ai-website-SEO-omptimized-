import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Whether this visitor asked for less movement, said only after the first
// render: the server can't know, and a first render that differs from its own
// makes React throw the page away and draw it again.
export function useStill() {
  const less = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  return ready && !!less;
}
