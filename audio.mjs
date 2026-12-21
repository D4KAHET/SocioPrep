import { MPEGDecoder } from "mpg123-decoder";
import { pipeline, env } from "@huggingface/transformers";
import fs from "node:fs";
env.allowRemoteModels = false;
env.localModelPath = "./";
let asr = await pipeline("automatic-speech-recognition", "models", {
  dtype: "q8",
  session_options: { intraOpNumThreads: 4 },
});
let dir =
  process.argv[2] || "Audio/";
for (let f of fs.readdirSync(dir).reverse()) {
  let out = "extracted/" + f.match(/\d\.\d/)[0] + ".audio.txt";
  if (fs.existsSync(out)) continue;
  let dec = new MPEGDecoder();
  await dec.ready;
  let {
    channelData: [x],
    sampleRate: r,
  } = dec.decode(fs.readFileSync(dir + f));
  dec.free();
  let y = new Float32Array(Math.floor((x.length * 16000) / r));
  for (let i = 0; i < y.length; i++) y[i] = x[Math.floor((i * r) / 16000)];
  console.log(f, y.length / 16000);
  let t = await asr(y, {
    chunk_length_s: 28,
    stride_length_s: 4,
    return_timestamps: true,
  });
  fs.writeFileSync(out, t.chunks.map((c) => c.text).join("\n"));
}
