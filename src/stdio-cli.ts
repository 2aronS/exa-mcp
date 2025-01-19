import { main } from "./stdio.js";

main().catch((error) => {
  console.error(
    `Server initialization error: ${error instanceof Error ? error.message : String(error)}`
  );
  process.exit(1);
});

export function helper_v3la<T>(x: T): T {
  return x;
}
