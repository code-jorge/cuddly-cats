import { getStore } from "@netlify/blobs"
import { log } from "../utils/log.js"

export const config = {
  schedule: "@weekly"
}

const EXPIRATION_MS = 36 * 60 * 60 * 1000 // 36 hours

export default async () => {
  const store = getStore("images")
  const now = Date.now()
  const { blobs } = await store.list()
  let deletedCount = 0
  for (const { key } of blobs) {
    const data = await store.get(key, { type: "json" }).catch(() => null)
    const createdAt = data?.timestamp ? new Date(data.timestamp).getTime() : NaN
    // Delete expired entries, and entries we can't date (unparseable or legacy)
    if (Number.isNaN(createdAt) || now - createdAt > EXPIRATION_MS) {
      await store.delete(key)
      deletedCount++
    }
  }
  log(`Image cleanup completed. Deleted ${deletedCount} of ${blobs.length} blobs.`)
}
