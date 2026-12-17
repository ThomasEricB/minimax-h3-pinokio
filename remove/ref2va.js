// Frees 21.0 GB by deleting the Ref2VA transformer.
// The shared encoder/VAEs and the FL2VA transformer are left untouched.
// Re-downloadable any time from "Download Models" in the menu.
module.exports = {
  run: [
    {
      method: "fs.rm",
      params: {
        path: "../app/models/diffusion_models/minimax_h3_fused_refdelta_r1024_turbo8_mystic07_int8_convrot.safetensors"
      }
    }
  ]
}
