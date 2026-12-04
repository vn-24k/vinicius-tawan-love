// Imagens responsivas geradas em tempo de build pelo vite-imagetools.
// Cada import com query gera versões WebP em várias larguras (srcset),
// reduzindo drasticamente o peso baixado em telas menores.

import heroCoupleSrcSet from '../assets/hero-couple.jpg?w=480;768;1024&format=webp&as=srcset';
import heroCoupleSrc from '../assets/hero-couple.jpg?w=768&format=webp';

import saoPauloSrcSet from '../assets/cities/sao-paulo.jpg?w=480;800;1200;1600&format=webp&as=srcset';
import saoPauloSrc from '../assets/cities/sao-paulo.jpg?w=800&format=webp';
import bangkokSrcSet from '../assets/cities/bangkok.jpg?w=480;800;1200;1600&format=webp&as=srcset';
import bangkokSrc from '../assets/cities/bangkok.jpg?w=800&format=webp';

import fusionSrcSet from '../assets/atmosphere/transcontinental-seamless-fusion.jpg?w=960;1440;1920;2560;3840&format=webp&quality=78&as=srcset';
import fusionSrc from '../assets/atmosphere/transcontinental-seamless-fusion.jpg?w=1920&format=webp&quality=78';
import lanternsSrcSet from '../assets/atmosphere/yi-peng-lanterns.jpg?w=720;1080;1600;2560&format=webp&quality=78&as=srcset';
import lanternsSrc from '../assets/atmosphere/yi-peng-lanterns.jpg?w=1600&format=webp&quality=78';
import sanctuarySrcSet from '../assets/atmosphere/amazonia-sanctuary-seamless.jpg?w=960;1440;1920;2560;3840&format=webp&quality=78&as=srcset';
import sanctuarySrc from '../assets/atmosphere/amazonia-sanctuary-seamless.jpg?w=1920&format=webp&quality=78';
import metropolisSrcSet from '../assets/atmosphere/metropolis-seamless.jpg?w=960;1440;1920;2560;3840&format=webp&quality=78&as=srcset';
import metropolisSrc from '../assets/atmosphere/metropolis-seamless.jpg?w=1920&format=webp&quality=78';

export interface ResponsiveImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

export const heroCoupleImage: ResponsiveImage = {
  src: heroCoupleSrc,
  srcSet: heroCoupleSrcSet,
  width: 1024,
  height: 1536,
};

export const saoPauloImage: ResponsiveImage = {
  src: saoPauloSrc,
  srcSet: saoPauloSrcSet,
  width: 1600,
  height: 1000,
};

export const bangkokImage: ResponsiveImage = {
  src: bangkokSrc,
  srcSet: bangkokSrcSet,
  width: 1600,
  height: 1000,
};

export const atmosphereImages = {
  fusion: { src: fusionSrc, srcSet: fusionSrcSet, width: 3840, height: 2143 },
  lanterns: { src: lanternsSrc, srcSet: lanternsSrcSet, width: 2560, height: 3873 },
  sanctuary: { src: sanctuarySrc, srcSet: sanctuarySrcSet, width: 3840, height: 2160 },
  metropolis: { src: metropolisSrc, srcSet: metropolisSrcSet, width: 3840, height: 2160 },
} satisfies Record<string, ResponsiveImage>;

// Pratos (pasta public/dishes): versões WebP responsivas geradas no build.
const dishSrcSets = import.meta.glob<string>('../../public/dishes/*.jpg', {
  eager: true,
  import: 'default',
  query: { w: '360;540;720', format: 'webp', as: 'srcset' },
});
const dishSrcs = import.meta.glob<string>('../../public/dishes/*.jpg', {
  eager: true,
  import: 'default',
  query: { w: '540', format: 'webp' },
});

/** Retorna src/srcSet WebP para um prato a partir do nome do arquivo (ex.: "feijoada"). */
export function getDishImage(name: string): { src: string; srcSet?: string } {
  const key = `../../public/dishes/${name}.jpg`;
  return {
    src: dishSrcs[key] ?? `/dishes/${name}.jpg`,
    srcSet: dishSrcSets[key],
  };
}
