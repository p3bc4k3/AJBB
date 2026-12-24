import React, { useLayoutEffect, useRef, useState } from 'react';

/** Image qui se dévoile une fois chargée ; son cadre scintille en attendant (voir index.css). */
const Photo = ({ className = '', alt, onLoad, onError, ...reste }: React.ImgHTMLAttributes<HTMLImageElement>) => {
  const ref = useRef<HTMLImageElement>(null);
  const [chargee, setChargee] = useState(true);

  useLayoutEffect(() => {
    if (ref.current && !ref.current.complete) setChargee(false);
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
