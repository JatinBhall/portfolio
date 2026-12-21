import { SITE_DATA } from "@/data/siteData"

export function triggerResumeDownload() {
  const link = document.createElement("a")
  link.href = SITE_DATA.resumeUrl
  link.download = SITE_DATA.resumeFileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
