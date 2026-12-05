import { getImage, getPrompt } from '../utils/image.js'
import { isValidRequestId } from '../utils/request-id.js'
import { log } from '../utils/log.js'
import { getStore } from "@netlify/blobs"

export const config = {
  background: true
}

// Runs as a background function (the `-background` filename suffix): the client
// gets a 202 immediately and polls /api/get-image for the result, so failures
// must be written to the store or the client never finds out about them.
export default async (request) => {
  const store = getStore("images")
  let id
  try {
    const body = await request.json()
    id = body.id
    const { tags } = body
    if (!isValidRequestId(id)) throw new Error("A valid image ID is required.")
    if (!Array.isArray(tags) || tags.length === 0) throw new Error("Tags are required as an array.")
    const prompt = getPrompt(tags)
    const response = await getImage(prompt)
    const content = response.data?.[0]?.b64_json
    if (!content) throw new Error("The image API returned no image data.")
    await store.setJSON(id, { content, id, timestamp: new Date().toISOString(), tags })
  } catch (error) {
    log(`Image generation failed for ${id}: ${error.message}`)
    if (isValidRequestId(id)) {
      await store.setJSON(id, { error: "Failed to generate the cat image.", id, timestamp: new Date().toISOString() })
    }
  }
}
