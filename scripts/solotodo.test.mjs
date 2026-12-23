// node scripts/solotodo.test.mjs
import assert from "node:assert";
import { setCampo } from "./solotodo.mjs";
const src = `[\n  {\n    id: "a",\n    historial: [1],\n    otro: 1,\n  },\n  {\n    id: "b",\n    otro: 2,\n  },\n]`;
const r = setCampo(setCampo(src, "a", "historial", [2], "nota"), "b", "historial", [["$1", 3]]);
assert.ok(r.includes(`id: "a",\n    historial: [2], // nota\n    otro: 1`), "reemplaza la línea existente");
assert.ok(r.includes(`id: "b",\n    historial: [["$1",3]],\n    otro: 2`), "agrega debajo del id si no existe");
console.log("ok");
