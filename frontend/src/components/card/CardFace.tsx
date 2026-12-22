// import type { HTMLAttributes } from 'react';

// type Props = HTMLAttributes<HTMLDivElement> & { back?: boolean };

// export default function CardFace({ back = false, className = '', children, ...rest }: Props) {
//   return (
//     <div
//       {...rest}
//       className={`neon-border face absolute inset-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a1030] via-[#0b1a45] to-[#1a0f3a] p-5 text-white ${back ? '[transform:rotateY(180deg)]' : ''} ${className}`}
//     >
//       {children}
//     </div>
//   );
// }


import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  back?: boolean;
};

export default function CardFace({
  back = false,
  className = "",
  children,
  ...rest
}: Props) {
  return (
    <div
      {...rest}
      className={`neon-border face absolute inset-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a1030] via-[#0b1a45] to-[#1a0f3a] p-5 text-white text-center ${
        back ? "[transform:rotateY(180deg)]" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}