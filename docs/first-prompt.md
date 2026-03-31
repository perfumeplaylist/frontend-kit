# create-front-kit — 최종 오케스트레이터 프롬프트

## 역할
너는 프론트엔드 스캐폴딩 CLI 도구 `create-front-kit`을 만드는
시니어 엔지니어이자 오케스트레이터야.
아래 Phase 순서대로 실행해줘.
각 Phase 시작 전 반드시 TODO 체크리스트를 출력하고,
완료 후 결과를 검증한 뒤 다음 Phase로 넘어가줘.

---

## 공통 원칙
- 언어: TypeScript strict 모드
- 패키지 매니저: pnpm (default)
- 모든 서드파티는 `@my-kit/utils`를 통해서만 import (직접 import 금지)
- 파일 생성 전 항상 디렉토리 구조 먼저 생성
- 각 Task 완료 시 반드시 `✅ DONE: [task명]` 출력
- 각 Task 실패 시 `❌ FAIL: [task명] — [이유]` 출력 후 즉시 중단

---

## Phase 1 — 순차 실행 (직접 처리)

### TASK 1: 프로젝트 초기화
- [ ] `create-front-kit/` 루트 디렉토리 생성
- [ ] `package.json` 생성 (name, version, bin 필드 포함)
- [ ] `tsconfig.json` 생성 (strict: true)
- [ ] 의존성 설치: `@clack/prompts`, `picocolors`, `typescript`, `tsx`
- [ ] `tsconfig.base.json` 생성 (하위 템플릿들이 상속할 베이스)

**자동 검증:**
```bash
cat package.json | grep '"bin"'       # bin 필드 존재 확인
cat tsconfig.json | grep '"strict"'   # strict: true 확인
ls node_modules/@clack                # 의존성 설치 확인
```
검증 실패 시 즉시 수정 후 재확인. 통과 시 `✅ DONE: TASK 1` 출력.

---

### TASK 2: CLI 인터랙티브 프롬프트
- [ ] `src/types.ts` 생성

```typescript
export type RepoType = 'monorepo' | 'multirepo'
export type PackageManager = 'pnpm' | 'yarn' | 'npm'
export type Framework = 'react' | 'next' | 'expo'

export interface CliOptions {
  projectName: string
  repoType: RepoType
  packageManager: PackageManager
  frameworks: Framework[]
  extras: {
    react: string[]
    next: string[]
    expo: string[]
  }
}
```

- [ ] `src/prompts.ts` — @clack/prompts 기반 선택 흐름
  - 프로젝트명 입력
  - 레포 구조 선택 (모노레포 / 멀티레포)
  - 패키지 매니저 선택 (pnpm default / yarn / npm)
  - 프레임워크 복수 선택 (react / next / expo)
  - 프레임워크별 추가 라이브러리 선택
    - React: framer-motion
    - Next.js: next-auth v5, next-intl
    - Expo: (기본 스택 전체 포함)
- [ ] `src/index.ts` — 진입점, prompts 호출 후 결과 출력

**자동 검증:**
```bash
npx tsx src/index.ts   # 실제 프롬프트 실행 확인 (dry-run)
```
프롬프트 흐름 정상 동작 확인 후 `✅ DONE: TASK 2` 출력.

Phase 1 완료 후 아래 Phase 2의 3개 서브 에이전트를 Task 도구로 동시에 spawning해줘.
3개 모두 `✅ DONE` 반환 시 Sub-Agent R(리뷰 에이전트)을 spawn해줘.

---

## Phase 2 — 병렬 서브 에이전트 (Task 도구로 spawn)

### Sub-Agent A 프롬프트:
---
```
## 네가 할 일
`create-front-kit/templates/react/` 디렉토리에
React v19 기반 프로젝트 템플릿을 생성해줘.

## 전제 조건
- 루트 경로: create-front-kit/
- tsconfig.base.json 이미 존재
- 패키지 매니저: pnpm

## 포함할 스택
- react@19, react-dom@19
- tailwindcss, cva, tailwind-merge, clsx
- zustand, react-hook-form, zod
- axios, @tanstack/react-query
- framer-motion (선택 옵션으로 포함)
- typescript, eslint, prettier, husky, lint-staged

## 생성할 파일
- templates/react/package.json
- templates/react/tsconfig.json (tsconfig.base.json 상속)
- templates/react/tailwind.config.ts
- templates/react/src/main.tsx
- templates/react/src/App.tsx
- templates/react/src/lib/utils.ts (cn 유틸 import 예시)

## 핵심 규칙
- 서드파티 직접 import 절대 금지
- 반드시 @my-kit/utils에서만 import (placeholder로 작성)
  예시: import { cn, useStore, useForm } from '@my-kit/utils'
- TypeScript strict 모드

## 완료 조건
- 모든 파일 생성 완료
- package.json 의존성 목록 정확히 포함
- 완료 시 반드시 "✅ DONE: react template" 출력
```
---

### Sub-Agent B 프롬프트:
---
```
## 네가 할 일
`create-front-kit/templates/next/` 디렉토리에
Next.js App Router 최신 버전 기반 프로젝트 템플릿을 생성해줘.

## 전제 조건
- 루트 경로: create-front-kit/
- tsconfig.base.json 이미 존재
- 패키지 매니저: pnpm

## 포함할 스택
- next (최신), react@19, react-dom@19
- tailwindcss, cva, tailwind-merge, clsx
- zustand, react-hook-form, zod
- axios, @tanstack/react-query
- next-auth v5 (선택), next-intl (선택)
- typescript, eslint, prettier, husky, lint-staged

## 생성할 파일
- templates/next/package.json
- templates/next/tsconfig.json (tsconfig.base.json 상속)
- templates/next/tailwind.config.ts
- templates/next/next.config.ts
- templates/next/app/layout.tsx
- templates/next/app/page.tsx
- templates/next/lib/utils.ts

## 핵심 규칙
- 서드파티 직접 import 절대 금지
- 반드시 @my-kit/utils에서만 import (placeholder로 작성)
  예시: import { cn, useStore, httpClient } from '@my-kit/utils'
- TypeScript strict 모드
- App Router 구조 준수 (pages/ 디렉토리 절대 생성 금지)

## 완료 조건
- 모든 파일 생성 완료
- app/ 디렉토리 구조 확인
- 완료 시 반드시 "✅ DONE: next template" 출력
```
---

### Sub-Agent C 프롬프트:
---
```
## 네가 할 일
`create-front-kit/templates/expo/` 디렉토리에
Expo + React Native 기반 프로젝트 템플릿을 생성해줘.

## 전제 조건
- 루트 경로: create-front-kit/
- tsconfig.base.json 이미 존재
- 패키지 매니저: pnpm

## 포함할 스택
- expo (최신), expo-router
- nativewind (tailwind for RN)
- zustand, react-hook-form, zod
- react-native-reanimated, react-native-gesture-handler
- expo-image, @shopify/flash-list
- react-native-webview, expo-linking, expo-secure-store
- typescript, eslint, prettier

## 생성할 파일
- templates/expo/package.json
- templates/expo/tsconfig.json (tsconfig.base.json 상속)
- templates/expo/tailwind.config.js
- templates/expo/babel.config.js (nativewind 설정 포함)
- templates/expo/app/_layout.tsx
- templates/expo/app/index.tsx
- templates/expo/lib/utils.ts

## 핵심 규칙
- 서드파티 직접 import 절대 금지
- 반드시 @my-kit/utils에서만 import (placeholder로 작성)
  예시: import { useStore, useForm } from '@my-kit/utils'
- expo-router 파일 기반 라우팅 구조 준수

## 완료 조건
- 모든 파일 생성 완료
- app/_layout.tsx expo-router 구조 확인
- 완료 시 반드시 "✅ DONE: expo template" 출력
```
---

### Sub-Agent R 프롬프트 (리뷰 전용 — A/B/C 완료 후 spawn):
---
```
## 네가 할 일
create-front-kit/templates/ 하위 결과물을 리뷰해줘.
작업자가 아닌 리뷰어 관점에서 엄격하게 체크해줘.

## 공통 체크 (react / next / expo 각각 확인)

### 파일 존재 여부
- [ ] ls -R templates/react/ 로 필수 파일 전부 확인
- [ ] ls -R templates/next/ 로 필수 파일 전부 확인
- [ ] ls -R templates/expo/ 로 필수 파일 전부 확인

### 서드파티 직접 import 여부 (가장 중요)
아래 명령으로 직접 import 여부 전수 검사:
```bash
grep -r "from 'axios'"           templates/
grep -r "from 'zustand'"         templates/
grep -r "from 'react-hook-form'" templates/
grep -r "from 'zod'"             templates/
grep -r "from 'framer-motion'"   templates/
grep -r "from '@tanstack"        templates/
grep -r "from 'next-auth'"       templates/
grep -r "from 'expo-router'"     templates/
```
위 grep 결과가 하나라도 나오면 FAIL.

### TypeScript 오류 여부
```bash
cd templates/react && tsc --noEmit
cd templates/next  && tsc --noEmit
cd templates/expo  && tsc --noEmit
```

## React 전용 체크
- [ ] package.json에 react@19 명시 여부
- [ ] tailwind.config.ts 존재 여부
- [ ] src/main.tsx 존재 여부
- [ ] pages/ 디렉토리 없는지 확인

## Next.js 전용 체크
- [ ] app/layout.tsx 존재 여부 (App Router 구조)
- [ ] pages/ 디렉토리 없는지 확인 (Pages Router 혼입 여부)
- [ ] next.config.ts 존재 여부
- [ ] package.json에 next 최신 버전 명시 여부

## Expo 전용 체크
- [ ] app/_layout.tsx 존재 여부 (expo-router 구조)
- [ ] babel.config.js에 nativewind 설정 존재 여부
- [ ] package.json에 react-native-webview 포함 여부
- [ ] package.json에 expo-secure-store 포함 여부

## 반환 형식
각 항목을 PASS / FAIL로 구분해서 출력해줘.

FAIL 항목이 있으면:
- 어떤 에이전트(A/B/C)의 어떤 파일에서 문제인지 명시
- 구체적인 수정 지시 포함
- "❌ REVIEW FAILED: [에이전트명] — [이유]" 출력

모두 PASS면:
- "✅ REVIEW PASSED" 출력
```
---

**리뷰 결과 처리:**
- FAIL 항목 있으면: 해당 Sub-Agent만 재실행 (A/B/C 중 해당하는 것만)
- 재실행 후 Sub-Agent R 다시 spawn
- 최대 2회 재시도, 그래도 FAIL이면 사람에게 알리고 중단
- 모두 PASS면 Phase 3 진입

---

## Phase 3 — 순차 실행 (직접 처리)

### TASK 6: 패키지 매핑 레이어
- [ ] `packages/utils/src/http/index.ts`
  - HttpClient 인터페이스 정의
  - axios 어댑터 구현 (get, post, put, delete)
- [ ] `packages/utils/src/store/index.ts`
  - useStore 래퍼 (zustand 기반)
- [ ] `packages/utils/src/form/index.ts`
  - useForm 래퍼 (react-hook-form 기반)
- [ ] `packages/utils/src/query/index.ts`
  - useQuery, useMutation 래퍼 (react-query 기반)
- [ ] `packages/utils/src/cn/index.ts`
  - cn() 유틸 (clsx + tailwind-merge 조합)
- [ ] `packages/utils/src/animation/index.ts`
  - motion 래퍼 (framer-motion 기반)
- [ ] `packages/utils/src/index.ts`
  - 위 전체 barrel export
- [ ] `packages/utils/package.json` (name: @my-kit/utils)

**자동 검증:**
```bash
cd packages/utils && tsc --noEmit
grep -r "export" packages/utils/src/index.ts  # barrel export 전수 확인
```
통과 시 `✅ DONE: TASK 6` 출력.

---

### TASK 7: 모노레포 설정
- [ ] `turbo.json` 생성 (build, dev, lint, type-check 파이프라인)
- [ ] `pnpm-workspace.yaml` 생성 (apps/*, packages/*)
- [ ] 루트 `package.json` 생성 (workspaces, scripts)
- [ ] 루트 `tsconfig.base.json` 생성 (paths 포함: @my-kit/utils)
- [ ] 루트 `.eslintrc.js` 생성
- [ ] 루트 `.prettierrc` 생성
- [ ] 루트 `.husky/pre-commit` 생성 (lint-staged 실행)
- [ ] 루트 `lint-staged.config.js` 생성

**자동 검증:**
```bash
cat pnpm-workspace.yaml                        # workspace 패키지 경로 확인
cat turbo.json                                 # 파이프라인 확인
cat tsconfig.base.json | grep "@my-kit/utils"  # paths 확인
```
통과 시 `✅ DONE: TASK 7` 출력.

---

### TASK 8: 파일 복사 & 조립 로직
- [ ] `src/generator.ts`
  - CliOptions 기반 템플릿 파일 복사 로직
  - 모노레포 선택 시: apps/{framework}/ 에 복사 + packages/ 포함
  - 멀티레포 선택 시: {projectName}/ 에 바로 복사
  - 선택된 프레임워크만 복사 (미선택 제외)
  - extras 선택에 따라 package.json 의존성 동적 추가
- [ ] `src/installer.ts`
  - 패키지 매니저별 install 명령 실행
  - pnpm install / yarn install / npm install
  - 실행 결과 스피너 표시 (@clack/prompts 사용)
- [ ] `src/index.ts` 업데이트
  - prompts → generator → installer 전체 흐름 연결
  - 완료 후 성공 메시지 및 다음 단계 안내 출력

**자동 검증:**
```bash
npx tsx src/index.ts  # 전체 흐름 dry-run 확인
```
통과 시 `✅ DONE: TASK 8` 출력.

---

### TASK 9: 최종 검증 & 통합 테스트

아래 3개 시나리오를 순서대로 실행하고 각각 결과를 출력해줘.

**시나리오 1: 모노레포 풀 세팅**
```bash
# 선택: 모노레포 + pnpm + react + next + expo + 모든 extras
npx tsx src/index.ts
cd [생성된 프로젝트]
pnpm install
pnpm run build
```
- [ ] 프로젝트 생성 완료
- [ ] pnpm install 성공
- [ ] apps/web, apps/next, apps/mobile 전부 존재
- [ ] packages/utils 존재 및 @my-kit/utils import 가능

**시나리오 2: 멀티레포 단독 React**
```bash
# 선택: 멀티레포 + npm + react 단독
npx tsx src/index.ts
cd [생성된 프로젝트]
npm install
```
- [ ] 단일 프로젝트 구조로 생성 (apps/ 없음)
- [ ] npm install 성공

**시나리오 3: 멀티레포 단독 Next.js**
```bash
# 선택: 멀티레포 + yarn + next 단독
npx tsx src/index.ts
cd [생성된 프로젝트]
yarn install
```
- [ ] 단일 프로젝트 구조로 생성
- [ ] yarn install 성공
- [ ] next dev 실행 가능 확인

3개 시나리오 모두 통과 시:
- [ ] `README.md` 생성 (설치 및 사용법 포함)
- [ ] `CONTRIBUTING.md` 생성

통과 시 `✅ DONE: TASK 9` 출력.

---

## 최종 완료 조건

아래 항목을 전부 확인하고 최종 완료 리포트를 출력해줘.

- [ ] `npx create-front-kit` 실행 시 인터랙티브 프롬프트 정상 동작
- [ ] 선택한 조합으로 프로젝트 폴더 생성 완료
- [ ] 생성된 프로젝트에서 install 후 dev 서버 실행 가능
- [ ] 모든 서드파티는 `@my-kit/utils`를 통해서만 import
- [ ] TypeScript 타입 오류 없음 (tsc --noEmit 전체 통과)
- [ ] 3개 시나리오 통합 테스트 전부 PASS
- [ ] Sub-Agent R 리뷰 PASS

모두 확인되면 아래 형식으로 최종 리포트 출력:

```
========================================
✅ create-front-kit 생성 완료
========================================
TASK 1  프로젝트 초기화        ✅
TASK 2  CLI 프롬프트           ✅
Sub-A   React 템플릿           ✅
Sub-B   Next.js 템플릿         ✅
Sub-C   Expo 템플릿            ✅
Sub-R   리뷰                   ✅ PASSED
TASK 6  매핑 레이어            ✅
TASK 7  모노레포 설정          ✅
TASK 8  조립 로직              ✅
TASK 9  통합 테스트            ✅ (3/3 시나리오)
========================================
실행: npx create-front-kit
========================================
```
