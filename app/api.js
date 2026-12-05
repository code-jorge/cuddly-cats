const fetchTags = async ()=> {
  try {
    const response = await fetch('/api/words')
    const { tags } = await response.json()
    return tags
  } catch (error) {
    logError("Error fetching tags", error)
    showError("Failed to fetch today's cat theme.")
    return []
  }
}

const fetchGallery = async (page = 1)=> {
  try {
    const response = await fetch(`/api/image-gallery?page=${page}`)
    const data = await response.json()
    return data
  } catch (error) {
    logError("Error fetching gallery", error)
    showError("Failed to fetch the gallery.")
    return { images: [], pagination: { currentPage: 1, totalPages: 0, totalImages: 0 } }
  }
}

const fetchVideoGallery = async (page = 1)=> {
  try {
    const response = await fetch(`/api/video-gallery?page=${page}`)
    const data = await response.json()
    return data
  } catch (error) {
    logError("Error fetching video gallery", error)
    showError("Failed to fetch the video gallery.")
    return { videos: [], pagination: { currentPage: 1, totalPages: 0, totalVideos: 0 } }
  }
}