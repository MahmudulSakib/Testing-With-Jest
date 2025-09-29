import { TextEncoder, TextDecoder } from "util";
import {
  ReadableStream,
  WritableStream,
  TransformStream,
} from "web-streams-polyfill/polyfill";

if (!global.TextEncoder) {
  global.TextEncoder = TextEncoder as any;
}
if (!global.TextDecoder) {
  global.TextDecoder = TextDecoder as any;
}
if (!global.ReadableStream) {
  global.ReadableStream = ReadableStream as any;
}
if (!global.WritableStream) {
  global.WritableStream = WritableStream as any;
}
if (!global.TransformStream) {
  global.TransformStream = TransformStream as any;
}
