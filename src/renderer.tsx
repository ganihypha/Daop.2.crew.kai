import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="id">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>KAI Companion — DAOP 2 Bandung ↔ Purwokerto</title>
        <meta name="description" content="Web app pendamping pegawai KAI DAOP 2 Bandung yang pulang seminggu sekali ke Purwokerto." />
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        <link href="/static/style.css" rel="stylesheet" />
      </head>
      <body class="bg-slate-50 text-slate-800">{children}</body>
    </html>
  )
})
