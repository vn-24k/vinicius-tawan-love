/// <reference types="vite/client" />

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.jpeg' {
  const src: string;
  export default src;
}

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.webp' {
  const src: string;
  export default src;
}

declare module '*.svg' {
  const src: string;
  export default src;
}

// Imports gerados pelo vite-imagetools (ex.: "foto.jpg?w=480;960&format=webp&as=srcset")
declare module '*as=srcset' {
  const srcset: string;
  export default srcset;
}

declare module '*format=webp' {
  const src: string;
  export default src;
}

declare module '*quality=78' {
  const src: string;
  export default src;
}
