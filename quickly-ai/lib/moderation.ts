const blocked = [
  /\b(nsfw|porn|pornografi|telanjang|nudity|seksual|sex)\b/i,
  /\b(csam|anak di bawah umur|eksploitasi anak)\b/i,
  /\b(gore|kekerasan ekstrem|penyiksaan|self-harm|bunuh diri)\b/i,
  /\b(malware|ransomware|keylogger|phishing|exploit|sql injection|ddos)\b/i,
  /\b(senjata|bom|narkoba|judi ilegal|penipuan|scam)\b/i,
  /\b(deepfake|wajah orang nyata tanpa izin)\b/i
];

export function isBlocked(text: string) {
  return blocked.some(r => r.test(text));
}

export const SAFE_BLOCK_MESSAGE = "Maaf, Quickly AI tidak dapat membantu membuat atau membahas konten yang melanggar kebijakan keselamatan.";
export const CODE_BLOCK_MESSAGE = "Kode ini tidak dapat dijalankan karena melanggar kebijakan keamanan Quickly AI.";
