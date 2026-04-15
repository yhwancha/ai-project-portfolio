# Notion 연동 Todo List

## 1. Notion 설정 (직접 해야 함)

- [ ] Notion에서 새 데이터베이스 생성 (포트폴리오용)
- [ ] 데이터베이스 필드 설정
  - `Title` (제목)
  - `Description` (텍스트)
  - `URL` (배포 링크)
  - `GitHub` (깃허브 링크)
  - `Thumbnail` (이미지 URL)
  - `Technologies` (멀티셀렉트)
  - `Status` (셀렉트: Completed / In Progress)
  - `Date` (날짜)
- [x] Notion Integration(API 키) 생성 → https://www.notion.so/my-integrations
- [x] 생성한 Integration을 해당 데이터베이스에 연결 (Share → Invite)
- [x] Database ID 복사 (DB URL에서 추출) → `342a754b133c80eab511c5e885237978`

## 2. 코드 작업 (Claude가 할 것)

- [x] `@notionhq/client` 패키지 설치
- [x] `.env.local` 파일 생성 (`NOTION_TOKEN`, `NOTION_DATABASE_ID`)
- [x] `lib/notion.js` 생성 (Notion API 클라이언트 + 데이터 파싱)
- [x] `pages/index.js` → `getStaticProps` + ISR 적용
- [x] `next.config.js` → Notion 이미지 도메인 허용 설정
- [x] 기존 `data/projects.js` fallback으로 유지 (Notion 연결 안 됐을 때 대비)
- [x] `.env.local`에 Integration 토큰 입력

## 3. Vercel 배포 설정

- [ ] Vercel 환경변수에 `NOTION_TOKEN`, `NOTION_DATABASE_ID` 추가
- [ ] (선택) Notion 변경 시 Vercel 자동 재배포 Webhook 설정
