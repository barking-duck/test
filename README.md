# Vite + React + TypeScript

이 프로젝트는 [Vite](https://vitejs.dev/)의 React + TypeScript 템플릿을 기반으로 하며, 스타일링을 위해 [Tailwind CSS](https://tailwindcss.com/)가 설정되어 있습니다.

## Scripts

- `npm install` – 의존성 설치
- `npm run dev` – 개발 서버 실행
- `npm run build` – 프로덕션 번들 빌드
- `npm run lint` – ESLint 검사 수행
- `npm run preview` – 빌드 결과 미리보기

## Tailwind CSS 사용법

- 전역 스타일은 `src/index.css`에서 Tailwind의 `@layer`를 활용해 정의합니다.
- 컴포넌트 단위 스타일은 JSX 요소에 Tailwind 유틸리티 클래스를 바로 적용합니다.
- Tailwind 설정은 `tailwind.config.js`에서 수정할 수 있으며, 필요한 경우 테마 확장을 통해 커스텀 애니메이션이나 그림자 등을 정의할 수 있습니다.

## 개발 시작하기

1. 의존성을 설치합니다.
   ```bash
   npm install
   ```
2. 개발 서버를 실행합니다.
   ```bash
   npm run dev
   ```
3. 브라우저에서 안내되는 로컬 주소로 접속합니다.

필요에 따라 `package.json`의 설정을 수정하거나 추가 패키지를 설치해 프로젝트를 확장할 수 있습니다.
