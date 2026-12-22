import React from 'react';

const screen = 'absolute shadow-[0_18px_40px_-12px_rgb(15_25_50/0.45)]';

// Tilted screens on the project's colour. Decorative: the card
// has its own text.
const Thumbnail = ({ project, className = '' }) => {
  const { screens, phone, color } = project;
  return (
    <div aria-hidden="true" style={{ backgroundColor: color }} className={`relative overflow-hidden rounded-2xl ${className}`}>
      {phone ? (
        <>
          <img
            src={screens[0].image}
            alt=""
            loading="lazy"
            decoding="async"
            className={`${screen} -left-[6%] top-[15%] w-[88%] max-w-none -rotate-6 rounded-xl`}
          />
          <img
            src={phone}
            alt=""
            loading="lazy"
            decoding="async"
            className={`${screen} right-[7%] top-[24%] w-[27%] min-w-[104px] max-w-[190px] rotate-6 rounded-[1.4rem] border-[5px] border-[#131a28]`}
          />
        </>
      ) : (
        <>
          <img
            src={screens[3].image}
            alt=""
            loading="lazy"
            decoding="async"
            className={`${screen} -right-[14%] top-[7%] w-[82%] max-w-none rotate-6 rounded-xl`}
          />
          <img
            src={screens[0].image}
            alt=""
            loading="lazy"
            decoding="async"
            className={`${screen} -left-[8%] top-[40%] w-[88%] max-w-none -rotate-3 rounded-xl`}
          />
        </>
      )}
    </div>
  );
};

export default Thumbnail;
