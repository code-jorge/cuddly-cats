import { S3Client, paginateListObjectsV2 } from '@aws-sdk/client-s3'

const s3Client = new S3Client({
  credentials: {
    accessKeyId: process.env.PROJECT_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.PROJECT_AWS_SECRET_ACCESS_KEY,
  },
  region: process.env.PROJECT_AWS_REGION,
})

// ListObjectsV2 returns at most 1000 keys per call, so follow continuation tokens
export const listAllKeys = async (bucket, prefix)=> {
  const keys = []
  for await (const page of paginateListObjectsV2({ client: s3Client }, { Bucket: bucket, Prefix: prefix })) {
    for (const object of page.Contents ?? []) keys.push(object.Key)
  }
  return keys
}

export default s3Client
