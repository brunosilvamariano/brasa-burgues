import { ingredientPhotos } from '@/data/ingredientPhotos';

/** An inline SVG viewport displays one whole ingredient from its photographic sheet. */
export function IngredientPhoto({ id, className }: { id: string; className?: string }) {
  const photo = ingredientPhotos[id];
  return (
    <svg
      className={className}
      viewBox={`60 ${photo.y} 904 ${photo.height}`}
      aria-hidden="true"
      focusable="false"
    >
      <svg
        x="60"
        y={photo.y}
        width="904"
        height={photo.height}
        viewBox={`60 ${photo.y} 904 ${photo.height}`}
        overflow="hidden"
      >
        <image href={photo.src} width="1024" height="1536" />
      </svg>
    </svg>
  );
}
