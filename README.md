# Story Book - Next.js 컴포넌트 라이브러리

이 프로젝트는 Next.js와 Storybook을 사용하여 재사용 가능한 React 컴포넌트들을 개발하고 테스트하는 환경을 제공합니다.

## 🚀 시작하기

### 필수 요구사항

- Node.js 18.0.0 이상
- npm 또는 yarn

### 설치

```bash
# 의존성 설치
npm install --legacy-peer-deps

# 또는 yarn 사용시
yarn install
```

### 개발 서버 실행

```bash
# Next.js 개발 서버 실행
npm run dev

# Storybook 개발 서버 실행
npm run storybook
```

## 📚 Storybook

Storybook은 컴포넌트를 독립적으로 개발하고 테스트할 수 있는 도구입니다.

### Storybook 실행

```bash
npm run storybook
```

브라우저에서 `http://localhost:6006`으로 접속하여 Storybook을 확인할 수 있습니다.

### Storybook 빌드

```bash
npm run build-storybook
```

## 🧩 컴포넌트

현재 프로젝트에는 다음 컴포넌트들이 포함되어 있습니다:

### Button 컴포넌트

재사용 가능한 버튼 컴포넌트입니다.

**Props:**

- `variant`: 'primary' | 'secondary' | 'danger'
- `size`: 'small' | 'medium' | 'large'
- `disabled`: boolean
- `onClick`: () => void

**사용 예시:**

```tsx
import { Button } from "@/components";

<Button variant="primary" size="medium" onClick={() => console.log("클릭!")}>
  클릭하세요
</Button>;
```

### Card 컴포넌트

콘텐츠를 담는 카드 컴포넌트입니다.

**Props:**

- `title`: string
- `imageUrl`: string
- `imageAlt`: string
- `shadow`: 'none' | 'small' | 'medium' | 'large'
- `padding`: 'small' | 'medium' | 'large'
- `onClick`: () => void

**사용 예시:**

```tsx
import { Card } from "@/components";

<Card title="카드 제목" shadow="medium">
  카드 내용입니다.
</Card>;
```

### Input 컴포넌트

다양한 상태를 지원하는 입력 필드 컴포넌트입니다.

**Props:**

- `label`: string
- `type`: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
- `size`: 'small' | 'medium' | 'large'
- `state`: 'default' | 'error' | 'success'
- `disabled`: boolean
- `required`: boolean
- `helperText`: string
- `errorMessage`: string

**사용 예시:**

```tsx
import { Input } from "@/components";

<Input label="이메일" type="email" placeholder="example@email.com" required />;
```

## 🛠 기술 스택

- **Next.js 15** - React 프레임워크
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 스타일링
- **Storybook 8** - 컴포넌트 개발 및 테스트
- **ESLint** - 코드 품질 관리

## 📁 프로젝트 구조

```
src/
├── app/                 # Next.js App Router
├── components/          # 재사용 가능한 컴포넌트
│   ├── Button.tsx
│   ├── Button.stories.tsx
│   ├── Card.tsx
│   ├── Card.stories.tsx
│   ├── Input.tsx
│   ├── Input.stories.tsx
│   └── index.ts
.storybook/             # Storybook 설정
├── main.ts
└── preview.ts
```

## 🎨 스타일링

이 프로젝트는 Tailwind CSS를 사용합니다. 모든 컴포넌트는 Tailwind 클래스를 사용하여 스타일링되며, 다크 모드와 반응형 디자인을 지원합니다.

## 📝 새 컴포넌트 추가하기

1. `src/components/` 디렉토리에 새 컴포넌트 파일 생성
2. 컴포넌트와 함께 `.stories.tsx` 파일 생성
3. `src/components/index.ts`에 export 추가
4. Storybook에서 컴포넌트 확인

## 🤝 기여하기

1. 이 저장소를 포크합니다
2. 새 기능 브랜치를 생성합니다 (`git checkout -b feature/새기능`)
3. 변경사항을 커밋합니다 (`git commit -am '새 기능 추가'`)
4. 브랜치에 푸시합니다 (`git push origin feature/새기능`)
5. Pull Request를 생성합니다

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다.
