export const ITEM_PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://w3.org" width="400" height="400" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#F3E8FF"/>
      <rect x="135" y="145" width="130" height="95" rx="16" fill="none" stroke="#9C27B0" stroke-width="8"/>
      <circle cx="200" cy="192" r="24" fill="none" stroke="#9C27B0" stroke-width="8"/>
      <path d="M165 145 L176 128 H224 L235 145" fill="none" stroke="#9C27B0" stroke-width="8" stroke-linejoin="round"/>
      <text x="200" y="275" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="18" font-weight="600" fill="#7B2B3A">
        Фото не добавлено
      </text>
    </svg>
  `);