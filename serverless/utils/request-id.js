// Image request IDs are generated client-side as `cat-<timestamp>` and are used
// as both blob keys and S3 object names, so only accept that exact shape.
const REQUEST_ID_PATTERN = /^cat-\d{10,16}$/

export const isValidRequestId = (id)=> typeof id === 'string' && REQUEST_ID_PATTERN.test(id)
