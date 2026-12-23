# JeffGeerling.com - Website

[![CI](https://github.com/geerlingguy/jeffgeerling-com/actions/workflows/ci.yml/badge.svg)](https://github.com/geerlingguy/jeffgeerling-com/actions/workflows/ci.yml)

This repository contains the [Hugo](https://gohugo.io) source to build [JeffGeerling.com](https://www.jeffgeerling.com).

## Create a new blog post

To create a new blog post, either run this command from within this directory:

```
hugo new content blog/2026/01/my-blog-post/index.md
```

Or use the alias `blog` to create a new post (from anywhere on the computer) based on a given title:

```
blog "My blog post"
```

### Embedding an image

To embed a single image from the post's directory, use the `figure` shortcode:

```
{{< figure
  src="example-image.jpg"
  alt="Alt text for the example image"
  width="700"
  height="auto"
  class="insert-image"
>}}
```

### Image carousels

To show multiple images in a carousel, list them inside a `carousel` shortcode. Images must be in the post's directory:

```
{{< carousel >}}
![Alt text for the first image](first-image.jpg)
![Alt text for the second image](second-image.jpg)
{{< /carousel >}}
```

The alt text also shows as a caption when hovering over the image, cut off after 50 words.

## Local Development

After Hugo is installed (`brew install hugo`), run:

```
# Add `-D` to render drafts, `-F` to render future posts, and `--gc` if stale.
hugo server --disableFastRender -D -F --gc
```

And make sure the following is added to your `/etc/hosts` file:

```
127.0.0.1 dev.jeffgeerling.com
```

Visit [http://dev.jeffgeerling.com:1313/](http://dev.jeffgeerling.com:1313/) in your browser, to preview changes live.

If you're just editing individual content pages (e.g. writing a new blog post or editing an existing piece of content), you can drop the `--disableFastRender` option for a speedier experience.

### Local Dev with Comments

Head over to the (currently private) `mm-comments` project and run:

```
docker compose --env-file .env.dev --profile debug up
```

## Production Deployment

This site can be deployed in less than a minute using the `deploy-site.sh` shell script on the production server:

```
git push && ssh geerlingguy@sshjg.jeffgeerling.com ./deploy-site.sh
```

## License

Hugo-related configuration and assets are released under the Apache 2.0 license.

All content and images are Copyright Jeff Geerling. All rights reserved.
