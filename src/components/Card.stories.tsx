import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";

const meta: Meta<typeof Card> = {
  title: "Example/Card",
  component: Card,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    shadow: {
      control: { type: "select" },
      options: ["none", "small", "medium", "large"],
    },
    padding: {
      control: { type: "select" },
      options: ["small", "medium", "large"],
    },
    title: {
      control: { type: "text" },
    },
    imageUrl: {
      control: { type: "text" },
    },
    imageAlt: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "카드 제목",
    children: "이것은 카드의 내용입니다. 여기에 다양한 정보를 표시할 수 있습니다.",
  },
};

export const WithImage: Story = {
  args: {
    title: "이미지가 있는 카드",
    imageUrl: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=300&fit=crop",
    imageAlt: "아름다운 풍경",
    children: "이미지와 함께 표시되는 카드입니다. 이미지는 카드 상단에 표시됩니다.",
  },
};

export const NoShadow: Story = {
  args: {
    title: "그림자 없는 카드",
    shadow: "none",
    children: "그림자가 없는 심플한 카드입니다.",
  },
};

export const LargeShadow: Story = {
  args: {
    title: "큰 그림자 카드",
    shadow: "large",
    children: "큰 그림자로 강조된 카드입니다.",
  },
};

export const SmallPadding: Story = {
  args: {
    title: "작은 패딩",
    padding: "small",
    children: "작은 패딩을 가진 컴팩트한 카드입니다.",
  },
};

export const LargePadding: Story = {
  args: {
    title: "큰 패딩",
    padding: "large",
    children: "큰 패딩으로 여유로운 느낌의 카드입니다.",
  },
};

export const Clickable: Story = {
  args: {
    title: "클릭 가능한 카드",
    children: "이 카드는 클릭할 수 있습니다. 마우스를 올려보세요!",
  },
};
