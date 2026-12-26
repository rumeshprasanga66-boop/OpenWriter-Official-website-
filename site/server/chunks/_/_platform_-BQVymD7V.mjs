const prodAssetNames = {
  "darwin-aarch64-dmg": "opencode-desktop-mac-arm64.dmg",
  "darwin-x64-dmg": "opencode-desktop-mac-x64.dmg",
  "windows-x64-nsis": "opencode-desktop-win-x64.exe",
  "linux-x64-deb": "opencode-desktop-linux-amd64.deb",
  "linux-x64-appimage": "opencode-desktop-linux-x86_64.AppImage",
  "linux-x64-rpm": "opencode-desktop-linux-x86_64.rpm"
};
const betaAssetNames = {
  "darwin-aarch64-dmg": "opencode-desktop-mac-arm64.dmg",
  "darwin-x64-dmg": "opencode-desktop-mac-x64.dmg",
  "windows-x64-nsis": "opencode-desktop-win-x64.exe",
  "linux-x64-deb": "opencode-desktop-linux-amd64.deb",
  "linux-x64-appimage": "opencode-desktop-linux-x86_64.AppImage",
  "linux-x64-rpm": "opencode-desktop-linux-x86_64.rpm"
};
const downloadNames = {
  "darwin-aarch64-dmg": "OpenWriter Desktop.dmg",
  "darwin-x64-dmg": "OpenWriter Desktop.dmg",
  "windows-x64-nsis": "OpenWriter Desktop Installer.exe"
};
async function GET({
  params: {
    platform,
    channel
  }
}) {
  const assetName = channel === "stable" ? prodAssetNames[platform] : betaAssetNames[platform];
  if (!assetName) return new Response(null, {
    status: 404
  });
  const resp = await fetch(`https://github.com/anomalyco/${channel === "stable" ? "opencode" : "opencode-beta"}/releases/latest/download/${assetName}`);
  const downloadName = downloadNames[platform];
  const headers = new Headers(resp.headers);
  if (downloadName) headers.set("content-disposition", `attachment; filename="${downloadName}"`);
  return new Response(resp.body, {
    status: resp.status,
    statusText: resp.statusText,
    headers
  });
}
export {
  GET
};
