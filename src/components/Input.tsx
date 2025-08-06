import React from "react";

export interface InputProps {
  /**
   * 입력 필드의 라벨
   */
  label?: string;
  /**
   * 입력 필드의 플레이스홀더
   */
  placeholder?: string;
  /**
   * 입력 필드의 타입
   */
  type?: "text" | "email" | "password" | "number" | "tel" | "url";
  /**
   * 입력 필드의 값
   */
  value?: string;
  /**
   * 입력 필드의 크기
   */
  size?: "small" | "medium" | "large";
  /**
   * 입력 필드의 상태
   */
  state?: "default" | "error" | "success";
  /**
   * 비활성화 여부
   */
  disabled?: boolean;
  /**
   * 필수 입력 여부
   */
  required?: boolean;
  /**
   * 도움말 텍스트
   */
  helperText?: string;
  /**
   * 오류 메시지
   */
  errorMessage?: string;
  /**
   * 값 변경 이벤트 핸들러
   */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /**
   * 포커스 이벤트 핸들러
   */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /**
   * 블러 이벤트 핸들러
   */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
}

/**
 * 재사용 가능한 Input 컴포넌트
 */
export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  type = "text",
  value,
  size = "medium",
  state = "default",
  disabled = false,
  required = false,
  helperText,
  errorMessage,
  onChange,
  onFocus,
  onBlur,
  ...props
}) => {
  const baseClasses = "w-full border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1";

  const sizeClasses = {
    small: "px-3 py-1.5 text-sm",
    medium: "px-4 py-2 text-base",
    large: "px-5 py-3 text-lg",
  };

  const stateClasses = {
    default: "border-gray-300 focus:border-blue-500 focus:ring-blue-500",
    error: "border-red-500 focus:border-red-500 focus:ring-red-500",
    success: "border-green-500 focus:border-green-500 focus:ring-green-500",
  };

  const inputClasses = `${baseClasses} ${sizeClasses[size]} ${stateClasses[state]} ${
    disabled ? "bg-gray-100 cursor-not-allowed opacity-50" : "bg-white"
  }`;

  const displayErrorMessage = state === "error" && errorMessage;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        required={required}
        className={inputClasses}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        {...props}
      />
      {(helperText || displayErrorMessage) && (
        <p className={`mt-1 text-sm ${displayErrorMessage ? "text-red-600" : "text-gray-500"}`}>
          {displayErrorMessage || helperText}
        </p>
      )}
    </div>
  );
};
