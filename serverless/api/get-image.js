import { getStore } from "@netlify/blobs"
import { isValidRequestId } from '../utils/request-id.js'

export default async (request) => {
  try {
    const store = getStore("images")
    const id = new URL(request.url).searchParams.get("id")
    if (!isValidRequestId(id)) return Response.json({ error: "A valid image ID is required." }, { status: 400 })
    const imageData = await store.get(id, { type: "json" })
    if (!imageData) return Response.json({ pending: true }, { status: 404 })
    return Response.json(imageData)
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
