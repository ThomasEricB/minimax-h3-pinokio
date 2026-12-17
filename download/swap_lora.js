module.exports = {
  run: [
    {
      when: "{{!exists('app/models/loras/SS_FaceSwap_MiniMax_H3_REF2VA.safetensors')}}",
      method: "fs.download",
      params: {
        uri: "https://huggingface.co/RunningHubAI/rh-ss-faceswap-minimax-h3-ref2va-lora/resolve/main/SS_FaceSwap_MiniMax_H3_REF2VA.safetensors?download=true",
        dir: "../app/models/loras"
      }
    }
  ]
}