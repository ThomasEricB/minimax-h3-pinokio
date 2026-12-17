// Frees 27.0 GB by deleting the int8 text encoder.
// Re-downloadable any time from "Download Models" in the menu.
module.exports = {
  run: [
    {
      method: "fs.rm",
      params: {
        path: "../app/models/diffusion_models/MiniMax-H3/resolve/main/text_encoders/qwen3vl_32b_minimax_h3_int8_convrot.safetensors"
      }
    }
  ]
}
