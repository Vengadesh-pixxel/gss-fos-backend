import React, { ReactNode } from "react";

type Props = {
  title: string;
  icon: ReactNode;
  subTitle?: string;
  actions?: ReactNode;
  titleSize?: string;
};

const TitleBar = ({ title, subTitle, icon, actions, titleSize }: Props) => {
  return (
    <div className="sticky z-10 top-0 w-full border-b p-4 bg-slate-100 text-xl font-medium flex items-center gap-3">
      {icon}
      <div>
        <h1 className={titleSize}>{title}</h1>
        {subTitle && <p className="text-xs text-slate-500">{subTitle}</p>}
      </div>
      {actions}
    </div>
  );
};

export default TitleBar;
