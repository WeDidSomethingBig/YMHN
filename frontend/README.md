# 티켓팅 앱 프로젝트

React + TypeScript + Vite를 기반으로 한 티켓팅 웹 애플리케이션입니다.

## 🚀 기술 스택

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Styling**: CSS Modules
- **State Management**: React Hooks
- **Routing**: React Router

## 📁 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── Layout/         # 레이아웃 관련 컴포넌트
│   ├── Calendar.tsx    # 캘린더 컴포넌트
│   ├── CategoryTabs.tsx
│   ├── EventList.tsx
│   ├── PerformanceGrid.tsx
│   ├── PickCarousel.tsx
│   ├── SearchBar.tsx
│   ├── Top5List.tsx
│   └── MoreButton.tsx
├── pages/              # 페이지 컴포넌트
│   ├── HomePage.tsx
│   ├── LoginPage.tsx
│   ├── MyCalendarPage.tsx
│   ├── PerformanceDetailPage.tsx
│   ├── PerformancePage.tsx
│   ├── ProfilePage.tsx
│   ├── SchedulePage.tsx
│   ├── SearchResultPage.tsx
│   ├── SignupPage.tsx
│   ├── TicketingDetailPage.tsx
│   ├── TicketingPage.tsx
│   └── TicketPage.tsx
├── services/           # API 서비스
├── types/              # TypeScript 타입 정의
├── utils/              # 유틸리티 함수
└── styles/             # 스타일 관련 파일
```

## 🛠️ 초기 설정

### 필수 요구사항
- Node.js 18.0.0 이상
- npm 또는 yarn

### 설치 및 실행

1. **저장소 클론**
```bash
git clone [repository-url]
cd ticketing-app
```

2. **의존성 설치**
```bash
npm install
```

3. **개발 서버 실행**
```bash
npm run dev
```

4. **빌드**
```bash
npm run build
```

5. **타입 체크**
```bash
npm run type-check
```

## 📋 개발 가이드라인

### 1. 컴포넌트 관리 원칙
- **담당자 전용 수정**: 각 컴포넌트는 지정된 담당자만 수정
- **컴포넌트 수정 시 반드시 담당자와 사전 협의**

### 2. 페이지 개발 원칙
- **공통 컴포넌트 우선 사용**: 기존 컴포넌트를 최대한 활용
- **커스터마이징 시 새로운 컴포넌트 생성**: 페이지 내부에서 직접 커스터마이징하지 말고, 새로운 컴포넌트를 만들어서 사용

### 3. 코드 컨벤션
- **TypeScript**: 엄격한 타입 체크 사용
- **ESLint**: 코드 품질 유지
- **컴포넌트 네이밍**: PascalCase 사용
- **파일 네이밍**: kebab-case 사용

## 📝 현재 구현 상태

### ✅ 구현 완료
- 홈페이지 (메인 화면)
- 공연 목록 페이지
- 공연 상세 페이지
- 검색 기능
- 캘린더 기능 (기본)
- 프로필 페이지 (기본)

### 🚧 미구현 페이지
- **로그인/회원가입** (0-1 ~ 0-5)
- **티켓페이지** (3-2 ~ 3-4)
- **일정 등록 및 수정** (4-2 ~ 4-3)
- **정보수정 및 관심 작품 탭/알림** (5 ~ 5.3)
- **에러페이지**

## 🔧 개발 환경 설정

### ESLint 설정
프로덕션 환경에서는 타입 인식 린트 규칙을 활성화하는 것을 권장합니다:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      ...tseslint.configs.recommendedTypeChecked,
      ...tseslint.configs.strictTypeChecked,
      ...tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```

