import React from "react";

export interface CardProps {
  /**
   * 카드의 제목
   */
  title?: string;
  /**
   * 카드의 내용
   */
  children: React.ReactNode;
  /**
   * 카드의 이미지 URL
   */
  imageUrl?: string;
  /**
   * 카드의 이미지 alt 텍스트
   */
  imageAlt?: string;
  /**
   * 카드의 그림자 스타일
   */
  shadow?: "none" | "small" | "medium" | "large";
  /**
   * 카드의 패딩
   */
  padding?: "small" | "medium" | "large";
  /**
   * 카드 클릭 이벤트 핸들러
   */
  onClick?: () => void;
}

/**
 * 재사용 가능한 Card 컴포넌트
 */
export const Card: React.FC<CardProps> = ({
  title,
  children,
  imageUrl,
  imageAlt,
  shadow = "medium",
  padding = "medium",
  onClick,
  ...props
}) => {
  const baseClasses = "bg-white rounded-lg border border-gray-200 overflow-hidden transition-shadow";

  const shadowClasses = {
    none: "",
    small: "shadow-sm hover:shadow-md",
    medium: "shadow-md hover:shadow-lg",
    large: "shadow-lg hover:shadow-xl",
  };

  const paddingClasses = {
    small: "p-3",
    medium: "p-4",
    large: "p-6",
  };

  const classes = `${baseClasses} ${shadowClasses[shadow]} ${onClick ? "cursor-pointer" : ""}`;

  return (
    <div className={classes} onClick={onClick} {...props}>
      {imageUrl && (
        <div className="w-full h-48 overflow-hidden">
          <img src={imageUrl} alt={imageAlt || ""} className="w-full h-full object-cover" />
        </div>
      )}
      <div className={paddingClasses[padding]}>
        {title && <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>}
        <div className="text-gray-600">{children}</div>
      </div>
    </div>
  );
};
