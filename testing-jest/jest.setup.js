// Añade a expect comprobaciones sobre el DOM: toBeInTheDocument, toBeDisabled...
import "@testing-library/jest-dom";

// jsdom no trae TextEncoder y React Router lo usa al cargarse. Node sí lo tiene.
import { TextDecoder, TextEncoder } from "node:util";
Object.assign(globalThis, { TextEncoder, TextDecoder });
