import { FC, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { clsx } from "clsx";

interface LabelProps {
  htmlFor?: string; //Liên kết label với input qua id của input - Mọi form có label + input (htmlFor (React) / for (HTML))
  children: ReactNode; //Giá trị mà htmlFor trỏ đến - Phải khớp với htmlFor
  className?: string; //Nội dung chữ hiển thị trên label - Luôn có
}

const Label: FC<LabelProps> = ({ htmlFor, children, className }) => {
  return (
    <label
      htmlFor={htmlFor}
      className={clsx(
        twMerge(
          "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400",
          className,
        ),
      )}
    >
      {children}
    </label>
  );
};

export default Label;
