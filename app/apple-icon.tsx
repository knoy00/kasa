import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb21e"/><stop offset=".4" stop-color="#ff5a36"/><stop offset=".7" stop-color="#f0397e"/><stop offset="1" stop-color="#7b3cff"/></linearGradient></defs><rect width="32" height="32" rx="0" fill="url(#g)"/><g fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v18"/><path d="M21 13l-8.5 7"/><path d="M15.8 17.6 21.4 25"/></g></svg>`

export default function AppleIcon() {
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" width={180} height={180} src={`data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`} />,
    size,
  )
}
