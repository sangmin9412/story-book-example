"use client";

import { Button, Card, Input } from "@/components";
import { useState } from "react";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Story Book 컴포넌트 라이브러리</h1>
          <p className="text-lg text-gray-600">Next.js와 Storybook으로 만든 재사용 가능한 React 컴포넌트들</p>
        </div>

        {/* Button 컴포넌트 예제 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Button 컴포넌트</h2>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex flex-wrap gap-4 mb-4">
              <Button variant="primary" onClick={() => alert("Primary 버튼 클릭!")}>
                Primary Button
              </Button>
              <Button variant="secondary" onClick={() => alert("Secondary 버튼 클릭!")}>
                Secondary Button
              </Button>
              <Button variant="danger" onClick={() => alert("Danger 버튼 클릭!")}>
                Danger Button
              </Button>
            </div>
            <div className="flex flex-wrap gap-4 mb-4">
              <Button size="small">Small</Button>
              <Button size="medium">Medium</Button>
              <Button size="large">Large</Button>
            </div>
            <div className="flex gap-4">
              <Button disabled>Disabled Button</Button>
            </div>
          </div>
        </section>

        {/* Input 컴포넌트 예제 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Input 컴포넌트</h2>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="이름"
                placeholder="이름을 입력하세요"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                helperText="실제 이름을 입력해주세요"
              />
              <Input
                label="이메일"
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                state={email && !email.includes("@") ? "error" : "default"}
                errorMessage={email && !email.includes("@") ? "유효한 이메일을 입력하세요" : undefined}
              />
              <Input
                label="비밀번호"
                type="password"
                placeholder="비밀번호를 입력하세요"
                state="success"
                helperText="안전한 비밀번호입니다"
              />
              <Input label="전화번호" type="tel" placeholder="010-0000-0000" disabled value="010-1234-5678" />
            </div>
          </div>
        </section>

        {/* Card 컴포넌트 예제 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Card 컴포넌트</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card title="기본 카드" shadow="medium" onClick={() => alert("카드 클릭!")}>
              이것은 기본 카드입니다. 클릭할 수 있습니다.
            </Card>

            <Card
              title="이미지 카드"
              imageUrl="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=300&fit=crop"
              imageAlt="아름다운 풍경"
              shadow="large"
            >
              이미지가 포함된 카드입니다. 아름다운 풍경 사진이 표시됩니다.
            </Card>

            <Card title="작은 패딩 카드" padding="small" shadow="small">
              작은 패딩을 가진 컴팩트한 카드입니다.
            </Card>

            <Card title="큰 패딩 카드" padding="large" shadow="none">
              큰 패딩으로 여유로운 느낌의 카드입니다.
            </Card>

            <Card
              imageUrl="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop"
              imageAlt="산 풍경"
            >
              제목이 없는 이미지 카드입니다.
            </Card>

            <Card title="그림자 없는 카드" shadow="none">
              그림자가 없는 심플한 디자인의 카드입니다.
            </Card>
          </div>
        </section>

        {/* Storybook 링크 */}
        <section className="text-center">
          <div className="bg-white p-8 rounded-lg shadow-sm border">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Storybook에서 더 많은 예제 보기</h2>
            <p className="text-gray-600 mb-6">각 컴포넌트의 다양한 상태와 속성을 Storybook에서 확인할 수 있습니다.</p>
            <Button variant="primary" size="large" onClick={() => window.open("http://localhost:6006", "_blank")}>
              Storybook 열기
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
