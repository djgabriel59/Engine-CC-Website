# Engine CC Website

A small Next.js (app router) + Tailwind site with three calculators:

- **Engine displacement**: per-cylinder swept volume from bore and stroke, in metric (mm) or imperial (in). Shows cc and cu in.
- **Compression ratio**: static compression ratio from bore, stroke and chamber volume, with optional head gasket, deck height, piston dish and dome. Metric or imperial.
- **Power converter**: horsepower to kilowatts and back.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Layout

- `lib/convert.ts`: pure conversion and formatting logic (no React).
- `app/components/`: calculators and the tab container.
- `app/components/ui/`: shared `Field`, `Button`, `Tabs` and `CalculatorShell`.
