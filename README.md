# Amir Zamani — Personal Website

Personal portfolio and blog of **Amir Zamani**, Software Engineer (Python & C++, Computer Vision, Embedded Systems & IoT) and founder of [MARGIN Labs](https://github.com/margin-labs-ai).

Live (placeholder until a custom domain is connected): https://amirzamani1l.github.io/personal-website/

## Stack

- Next.js 16
- Tailwind CSS v4
- shadcn/ui

## Development

```bash
pnpm install --ignore-scripts
pnpm dev
pnpm build
```

Static export for GitHub Pages:

```bash
STATIC_EXPORT=1 BASE_PATH=/personal-website pnpm build
```

## Credits & License

This site is based on the open-source portfolio template [ncdai/chanhdai.com](https://github.com/ncdai/chanhdai.com) by Nguyen Chanh Dai, via [zephinax/personal-website](https://github.com/zephinax/personal-website). The original code is MIT licensed; see [LICENSE](./LICENSE). All personal content, branding, and data belong to Amir Zamani / MARGIN Labs.
