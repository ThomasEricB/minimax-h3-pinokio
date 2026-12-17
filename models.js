module.exports = {
  run: [
    {
      when: "{{exists('app/models/diffusion_models/minimax_h3_fastvideo_vsa_datafree_1300step_4step_int8_convrot.safetensors')}}",
      method: "fs.rm",
      params: {
        path: "app/models/diffusion_models/minimax_h3_fastvideo_vsa_datafree_1300step_4step_int8_convrot.safetensors"
      }
    },
    {
      when: "{{exists('app/models/diffusion_models/minimax_h3_fl2va_pruned_int8_convrot.safetensors')}}",
      method: "fs.rm",
      params: {
        path: "app/models/diffusion_models/minimax_h3_fl2va_pruned_int8_convrot.safetensors"
      }
    },
    {
      when: "{{exists('app/models/diffusion_models/minimax_h3_ref2va_pruned_int8_convrot.safetensors')}}",
      method: "fs.rm",
      params: {
        path: "app/models/diffusion_models/minimax_h3_ref2va_pruned_int8_convrot.safetensors"
      }
    },
    {
      when: "{{exists('app/models/text_encoders/qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors')}}",
      method: "fs.rm",
      params: {
        path: "app/models/text_encoders/qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors"
      }
    },
    {
      when: "{{exists('app/models/clip_projections/mmh3-4b-ClipProj-v3.1-mlp.safetensors')}}",
      method: "fs.rm",
      params: {
        path: "app/models/clip_projections/mmh3-4b-ClipProj-v3.1-mlp.safetensors"
      }
    },
    {
      when: "{{exists('app/models/loras/minimax_h3_fl2v_turbo_8step_v1.0_768p_comfyui_bf16.safetensors')}}",
      method: "fs.rm",
      params: {
        path: "app/models/loras/minimax_h3_fl2v_turbo_8step_v1.0_768p_comfyui_bf16.safetensors"
      }
    },
    {
      when: "{{exists('app/models/loras/minimax_h3_ref2v_turbo_8step_v1.0_768p_comfyui_bf16.safetensors')}}",
      method: "fs.rm",
      params: {
        path: "app/models/loras/minimax_h3_ref2v_turbo_8step_v1.0_768p_comfyui_bf16.safetensors"
      }
    },
    {
      method: "script.start",
      params: {
        uri: "download/text_encoder_gguf.js"
      }
    },
    {
      method: "script.start",
      params: {
        uri: "download/ref2va.js"
      }
    },
    {
      method: "script.start",
      params: {
        uri: "download/swap_lora.js"
      }
    }
  ]
}