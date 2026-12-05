import { listAllKeys } from './s3.js'

const BUCKET_NAME = process.env.PROJECT_S3_BUCKET_NAME

const extractDateFromFilename = (filename) => {
  const match = filename.match(/cat-video-(\d+)\.mp4$/)
  if (match) return new Date(parseInt(match[1], 10))
  return new Date(0)
}

export const getVideos = async ()=> {
  const keys = await listAllKeys(BUCKET_NAME, "Cuddle Cats/")
  return keys.sort((a, b) => extractDateFromFilename(b) - extractDateFromFilename(a)) // newest first
}

export const getVideoUrl = (video)=> {
  const baseUrl = `https://cdn.jorgeaguirre.es`;
  return `${baseUrl}/${encodeURIComponent(video)}`
}

export const isValidVideo = (url)=> {
  if (!url) return false
  return url.endsWith(".mp4") && url.includes("cat-video-")
}
