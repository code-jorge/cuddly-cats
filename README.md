## Cuddly cats

Generates cuddly cats using AI.

[![Netlify Status](https://api.netlify.com/api/v1/badges/3b05af0c-eca8-4ae6-a7e9-dab32f4d61a8/deploy-status)](https://app.netlify.com/sites/cuddly-cats/deploys)

### How it works

- It randomly picks 2 words from a list each day (using a random seed).
- It uses the OpenAI API (`gpt-image-2.6-sunburst`) to generate the image of a cat based on the 2 words.
- If the user likes it, it can be saved to an S3 bucket.
- All the saved images can be viewed in a gallery.
- Previously generated cat videos can still be browsed in the video gallery. Video generation has been retired.

### Routes

- `/` - Home page
- `/generate-image` - Generate a cat image
- `/gallery-images` - Browse all saved images
- `/gallery-videos` - Browse all previously generated videos

### Development

Requires Node 22.12+ (Netlify builds use Node 24, set in `netlify.toml`).

```sh
npm install
npm run dev
```

### Environment vars required

| Env var name                  | Description           |
|-------------------------------|-----------------------|
| PROJECT_AWS_ACCESS_KEY_ID     | AWS access key ID     |
| PROJECT_AWS_SECRET_ACCESS_KEY | AWS secret access key |
| PROJECT_AWS_REGION            | AWS region            |
| PROJECT_S3_BUCKET_NAME        | S3 bucket name        |

Image generation goes through [Netlify AI Gateway](https://docs.netlify.com/build/ai-gateway/overview/),
which injects `OPENAI_API_KEY` and `OPENAI_BASE_URL` into Functions automatically. Don't set
either of those yourself at the project or team level, or the gateway won't inject them. The
site needs at least one production deploy before the gateway is enabled.