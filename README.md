# Seven Hills Logistics

Marketing website and internal operations portal for Seven Hills Logistics.

## Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4
- Wouter (routing)

## Local dev

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Production build

```bash
npm run build
# output → dist/public/
```

## Vercel deployment

Set the following in your Vercel project settings:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist/public` |
| Install Command | `npm install` |

No environment variables required for a standard deployment.
