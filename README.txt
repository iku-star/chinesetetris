華語方塊｜雲端語音商業版

打開 index.html 即可遊玩。

這版重點：
- 移除真人聲音包匯入
- 改成雲端 TTS / voice cloning API 介接前端
- 讀題前會清洗文字，底線不再唸成「底線底線」
- 主介面只保留常用操作
- 背景音樂改成更明亮的 arcade 風格

建議：
- 正式部署時，請把 API 金鑰放在你自己的後端 Proxy。
- 前端的「語音設定」可直接接 ElevenLabs、Azure Speech，或你的自訂 TTS Proxy。

自訂 Proxy 建議輸入格式：
POST /tts
Content-Type: application/json
Authorization: Bearer <token>  （選填）

JSON body:
{
  "text": "請朗讀的文字",
  "kind": "word" | "question",
  "provider": "custom",
  "voice": "你的 voice id",
  "model": "你的 model",
  "item": { ...詞彙資料... }
}

回傳：
- audio/mpeg 或其他可被 <audio> 播放的音訊 Blob
