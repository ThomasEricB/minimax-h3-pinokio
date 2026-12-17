// Remove old workflows
module.exports = {
  run: [
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Image to Video - Turbo (NVIDIA).json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Image to Video - Turbo (NVIDIA).json"
      }
    },
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Image to Video - Turbo.json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Image to Video - Turbo.json"
      }
    },
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Image to Video (NVIDIA).json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Image to Video (NVIDIA).json"
      }
    },
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Lipsync - Turbo (NVIDIA).json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Lipsync - Turbo (NVIDIA).json"
      }
    },
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Lipsync - Turbo.json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Lipsync - Turbo.json"
      }
    },
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Lipsync (NVIDIA).json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Lipsync (NVIDIA).json"
      }
    },
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Reference to Video - Turbo (NVIDIA).json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Reference to Video - Turbo (NVIDIA).json"
      }
    },
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Reference to Video - Turbo.json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Reference to Video - Turbo.json"
      }
    },
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Reference to Video (NVIDIA).json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Reference to Video (NVIDIA).json"
      }
    },
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Text to Video - Turbo (NVIDIA).json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Text to Video - Turbo (NVIDIA).json"
      }
    },
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Text to Video - Turbo.json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Text to Video - Turbo.json"
      }
    },
    {
      when: "{{exists('app/user/default/workflows/Minimax H3 - Text to Video (NVIDIA).json')}}",
      method: "fs.rm",
      params: {
        path: "app/user/default/workflows/Minimax H3 - Text to Video (NVIDIA).json"
      }
    }
  ]
}