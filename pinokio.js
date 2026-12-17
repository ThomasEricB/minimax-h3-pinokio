module.exports = {
  version: "8.0",
  title: "MiniMax H3 ComfyUI",
  description: "MiniMax H3 omni-modal video generation in ComfyUI. Text/image/video/audio in, video with native 32kHz stereo audio out (768p default, 1080p+ supported). Disk-optimized: pruned INT8 + gguf weights (~63GB instead of ~290GB). NVIDIA only.",
  icon: "icon.png",
  menu: async (kernel, info) => {
    let installed = info.exists("app/env")
    let running = {
      install: info.running("install.js"),
      start: info.running("start.js"),
      update: info.running("update.js"),
      reset: info.running("reset.js")
    }
    let downloading = [
      "download/text_encoder_gguf.js",
      "download/qwen3_vl_4b.js",
      "download/text_encoder_int8.js",
      "download/vae.js",
      "download/ref2va.js",
      "download/swap_lora.js",
      "remove/ref2va.js",
      "remove/text_encoder_int8.js",
      "workflows.js"
    ]
    let is_downloading = null
    for (let item of downloading) {
      if (info.running(item) === true) {
        is_downloading = item
        break;
      }
    }

    // Which weights are actually on disk right now -- drives the menu below.
    let has = {
      ref2va: info.exists("app/models/diffusion_models/minimax_h3_fused_refdelta_r1024_turbo8_mystic07_int8_convrot.safetensors"),
      encoder_gguf: info.exists("app/models/text_encoders/Qwen3-VL-32B-Instruct-MiniMax-H3-L0-49-UD-IQ2_XXS.gguf"),
      encoder_int8: info.exists("app/models/text_encoders/qwen3vl_32b_minimax_h3_int8_convrot.safetensors"),
      vae: info.exists("app/models/vae/minimax_h3_video_vae_fp16.safetensors"),
      prompt_enhancer: info.exists("app/models/clip/qwen3vl_4b_bf16.safetensors"),
      swap_lora: info.exists("app/models/loras/SS_FaceSwap_MiniMax_H3_REF2VA.safetensors")
    }

    if (running.install) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Installing",
        href: "install.js",
      }]
    } else if (installed) {
      if (running.start) {
        let local = info.local("start.js")
        if (local && local.url) {
          return [{
            default: true,
            icon: "fa-solid fa-rocket",
            text: "Open Web UI",
            href: local.url,
          }, {
            icon: "fa-solid fa-terminal",
            text: "Terminal",
            href: "start.js",
          }]
        } else {
          return [{
            default: true,
            icon: "fa-solid fa-terminal",
            text: "Terminal",
            href: "start.js",
          }]
        }
      } else if (is_downloading) {
        return [{
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Downloading",
          href: is_downloading,
        }]
      } else if (running.update) {
        return [{
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Updating",
          href: "update.js",
        }]
      } else if (running.reset) {
        return [{
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Resetting",
          href: "reset.js",
        }]
      }

      // Only offer what is missing.
      let downloads = []
      if (!has.ref2va) {
        downloads.push({
          icon: "fa-solid fa-download",
          text: "Minimax H3 — fused_turbo (21.0GB)",
          href: "download/ref2va.js",
          mode: "refresh"
        })
      }
      if (!has.encoder_gguf) {
        downloads.push({
          icon: "fa-solid fa-download",
          text: "GGUF text encoder — (7GB)",
          href: "download/text_encoder_gguf.js",
          mode: "refresh"
        })
      }
      if (!has.encoder_int8) {
        downloads.push({
          icon: "fa-solid fa-download",
          text: "int8 text encoder — optional upgrade [High VRAM] (27.1GB)",
          href: "download/text_encoder_int8.js",
          mode: "refresh"
        })
      }
      if (!has.vae) {
        downloads.push({
          icon: "fa-solid fa-download",
          text: "Video and Audio VAE (5.8GB)",
          href: "download/vae.js",
          mode: "refresh"
        })
      }
      if (!has.prompt_enhancer) {
        downloads.push({
          icon: "fa-solid fa-download",
          text: "Prompt Enhancer (8.9GB)",
          href: "download/qwen3_vl_4b.js",
          mode: "refresh"
        })
      }
      if (!has.swap_lora) {
        downloads.push({
          icon: "fa-solid fa-download",
          text: "Face Swap Lora (65MB)",
          href: "download/swap_lora.js",
          mode: "refresh"
        })
      }

      // Each variant is independently removable -- 21GB back per click.
      let removals = []
      if (has.ref2va) {
        removals.push({
          icon: "fa-regular fa-trash-can",
          text: "Delete Minimax H3 — fused_turbo weights (frees 21.0GB)",
          href: "remove/ref2va.js",
          mode: "refresh",
          confirm: "Delete the Minimax H3 — fused_turbo weights? You can re-download them later."
        })
      }
       if (has.encoder_int8) {
        removals.push({
          icon: "fa-regular fa-trash-can",
          text: "Delete int8 text encoder (frees 27.0GB)",
          href: "remove/text_encoder_int8.js",
          mode: "refresh",
          confirm: "Delete the int8 text encoder? You can re-download them later."
        })
      }

      let menu = [{
        default: true,
        icon: "fa-solid fa-power-off",
        text: "Start",
        href: "start.js",
      }, {
        icon: "fa-solid fa-download",
        text: "Download Models",
        menu: downloads
      }]

      if (removals.length > 0) {
        menu.push({
          icon: "fa-solid fa-hard-drive",
          text: "Manage Disk Space",
          menu: removals
        })
      }

      return menu.concat([{
        icon: "fa-solid fa-diagram-project",
        text: "Reinstall Workflows",
        href: "workflows.js",
        mode: "refresh"
      }, {
        icon: "fa-solid fa-plug",
        text: "Update",
        href: "update.js",
      }, {
        icon: "fa-solid fa-plug",
        text: "Install",
        href: "install.js",
      }, {
        icon: "fa-regular fa-circle-xmark",
        text: "Reset",
        href: "reset.js",
        confirm: "Reset reinstalls ComfyUI. Your downloaded H3 weights are kept."
      }])
    } else {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Install",
        href: "install.js",
      }]
    }
  }
}
