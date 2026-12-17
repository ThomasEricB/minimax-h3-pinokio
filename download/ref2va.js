// H3-fused-refdelta-turbo8 -- omni-reference mode.
// Reference inputs: up to 9 images, up to 3 video clips, up to 3 audio clips
// (max 12 files total, <= 15s combined). Audio cannot be the sole input.
module.exports = {
  run: [
    {
      when: "{{!exists('app/models/diffusion_models/minimax_h3_fused_refdelta_r1024_turbo8_mystic07_int8_convrot.safetensors')}}",
      method: "fs.download",
      params: {
        uri: "https://huggingface.co/chfm/minimax-h3-fused-turbo-int8-convrot/resolve/main/diffusion_models/minimax_h3_fused_refdelta_r1024_turbo8_mystic07_int8_convrot.safetensors?download=true",
        dir: "../app/models/diffusion_models"
      }
    }
  ]
}
