import React from "react";

interface IHeadingTextProps {
  children: React.ReactNode;
}

export const HeadingText: React.FC<IHeadingTextProps> = ({ children }) => {
  return (
    <h1 className="basis-3/5 font-montserrat text-3xl font-bold">{children}</h1>
  );
};
