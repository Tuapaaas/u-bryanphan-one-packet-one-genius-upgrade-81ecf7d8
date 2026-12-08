// One Packet, One Genius Upgrade — entry program.
// Writes one vivid sentence naming the single best real-world upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl.
import { mkdirSync, writeFileSync } from "node:fs";

// The upgrade: miso brown butter — white miso whisked into foaming
// brown butter, swirled through the noodles. No egg, no cheese,
// no chilli oil: a pantry trick a chef would respect, doable tonight.
const SENTENCE =
  "Brown a knob of butter with white miso until it foams nutty and amber, then swirl it through the noodles so every strand gleams salty, glossy and rich.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
