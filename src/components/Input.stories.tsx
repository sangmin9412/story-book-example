import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Example/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: { type: "select" },
      options: ["text", "email", "password", "number", "tel", "url"],
    },
    size: {
      control: { type: "select" },
      options: ["small", "medium", "large"],
    },
    state: {
      control: { type: "select" },
      options: ["default", "error", "success"],
    },
    disabled: {
      control: { type: "boolean" },
    },
    required: {
      control: { type: "boolean" },
    },
    label: {
      control: { type: "text" },
    },
    placeholder: {
      control: { type: "text" },
    },
    helperText: {
      control: { type: "text" },
    },
    errorMessage: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "텍스트를 입력하세요",
  },
};

export const WithLabel: Story = {
  args: {
    label: "이름",
    placeholder: "이름을 입력하세요",
  },
};

export const Required: Story = {
  args: {
    label: "이메일",
    type: "email",
    placeholder: "example@email.com",
    required: true,
    helperText: "유효한 이메일 주소를 입력해주세요",
  },
};

export const WithError: Story = {
  args: {
    label: "비밀번호",
    type: "password",
    placeholder: "비밀번호를 입력하세요",
    state: "error",
    errorMessage: "비밀번호는 최소 8자 이상이어야 합니다",
    required: true,
  },
};

export const WithSuccess: Story = {
  args: {
    label: "사용자명",
    placeholder: "사용자명을 입력하세요",
    state: "success",
    helperText: "사용 가능한 사용자명입니다",
  },
};

export const Small: Story = {
  args: {
    label: "작은 입력 필드",
    size: "small",
    placeholder: "작은 크기",
  },
};

export const Large: Story = {
  args: {
    label: "큰 입력 필드",
    size: "large",
    placeholder: "큰 크기",
  },
};

export const Disabled: Story = {
  args: {
    label: "비활성화된 필드",
    placeholder: "입력할 수 없습니다",
    disabled: true,
    value: "비활성화된 값",
  },
};

export const Number: Story = {
  args: {
    label: "나이",
    type: "number",
    placeholder: "나이를 입력하세요",
    helperText: "숫자만 입력 가능합니다",
  },
};
