//   Text Encoder shared by BOTH H3 variants (FL2VA and Ref2VA).
//   Qwen3-VL-32B-Instruct-MiniMax-H3-L0-49-UD-IQ2_XXS.gguf 7 GB  (H3-Encoder)
module.exports = {
  run: [
    {
      when: "{{!exists('app/models/text_encoders/Qwen3-VL-32B-Instruct-MiniMax-H3-L0-49-UD-IQ2_XXS.gguf')}}",
      method: "fs.download",
      params: {
        uri: "https://huggingface.co/nif0/Qwen3-VL-32B-Instruct-MiniMax-H3-GGUF/resolve/main/Qwen3-VL-32B-Instruct-MiniMax-H3-L0-49-UD-IQ2_XXS.gguf?download=true",
        dir: "../app/models/text_encoders"
      }
    },
    {
      when: "{{!exists('app/models/text_encoders/Qwen3-VL-32B-Instruct-MiniMax-H3-L0-49-mmproj-BF16.gguf')}}",
      method: "fs.download",
      params: {
        uri: "https://huggingface.co/nif0/Qwen3-VL-32B-Instruct-MiniMax-H3-GGUF/resolve/main/Qwen3-VL-32B-Instruct-MiniMax-H3-L0-49-mmproj-BF16.gguf?download=true",
        dir: "../app/models/text_encoders"
      }
    }
  ]
}