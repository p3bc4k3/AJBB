import React, { useLayoutEffect, useRef, useState } from 'react';

/** Image qui se dévoile une fois chargée ; son cadre scintille en attendant (voir index.css). */
const Photo = ({ className = '', alt, onLoad, onError, ...reste }: React.ImgHTMLAttributes<HTMLImageElement>) => {
  const ref = useRef<HTMLImageElement>(null);
  const [chargee, setChargee] = useState(true);

  useLayoutEffect(() => {
    const image = ref.current;
    if (!image) return;
    if (!image.complete) setChargee(false);
    // Échec survenu avant l'arrivée de React : l'événement est rejoué.
    else if (image.currentSrc && !image.naturalWidth) image.dispatchEvent(new Event('error'));
  }, []);

  return (
    <img
      {...reste}
      ref={ref}
      alt={alt}
      onLoad={(event) => {
        setChargee(true);
        onLoad?.(event);
      }}
      onError={(event) => {
        setChargee(true);
        onError?.(event);
      }}
      className={`photo ${chargee ? '' : 'photo-attente'} ${className}`}
    />
  );
};

export default Photo;
