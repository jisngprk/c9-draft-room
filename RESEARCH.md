# Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — Research + Build Report

- **조사일:** 2026-12-11 (KST). **상태:** v0.4.0 완료 (Loop 3) — GRID 집계 파이프라인, Wilson CI, 양측 Fearless 심화(게임별 양측 픽·시리즈 승률 휴리스틱) + 게임별 매크로 타임라인 차트, 제출 팩(`docs/`) 포함. 상세는 `PHASE2.md` 참조.
- **우선순위:** 10개 해커톤 중 6위 (2026-12-11 00:54 Park 지시). 2차(기간 여유) 그룹.
- **공식 페이지:** https://cloud9.devpost.com/ · 규칙: https://cloud9.devpost.com/rules ·
  제출 세부: https://cloud9.devpost.com/details/submission-specifics ·
  JetBrains 블로그: https://blog.jetbrains.com/blog/2026/11/17/sky-s-the-limit-the-cloud9-jetbrains-global-hackathon-is-back

## 1. 핵심 요약

| 항목 | 내용 |
|---|---|
| 대회명 | Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 (2회차) |
| 주최 / 운영 | Sponsor Cloud9 Esports, Inc. / Administrator Devpost, Inc. / JetBrains, GRID 협찬 |
| 마감 | **2027-01-13 04:00 KST** (2027-01-12 11:00 PT, PST=UTC-8, `date` 명령으로 환산 검증: 2027-01-12 11:00 PST = 2027-01-13 04:00 KST 수요일). 등록·제출 기간 2026-11-17 11:00 PT ~ 2027-01-12 11:00 PT |
| 심사 | 2027-01-27 15:00 PT ~ 2027-02-03 15:00 PT (KST 2027-01-28 08:00 ~ 2027-02-04 08:00, `date` 환산 검증) |
| 수상 발표 | 2027-02-08 12:00 PT경 (KST 2027-02-09 05:00, `date` 환산 검증) |
| 상금 총액 | **$25,000 현금** (카테고리 $24,000 + 보너스 $1,000) + 부상품 |
| 참가 방식 | 온라인 전용, 전 세계 참가 (아래 자격 참조). 면접 없음 |
| 참가자 수 | **미확인** — 과업 지시문에는 약 2,077명이라고 있으나, 2026-12-11 조회한 Devpost 메인/규칙 페이지 본문에는 참가자 수가 표시되지 않아 검증 불가. 참고: 전년도(1회차)는 Cloud9 사례 페이지 기준 총 2,293명 등록, 180개 제출, 제출 전환율 7.8% |
| 필수 도구 | JetBrains 도구 1개 이상 (IDE / JetBrains Air / AI Coding Agent Junie). 다른 에디터 병행 가능 |

## 2. 상금 배분 (공식 규칙 §8, Devpost 메인 페이지와 일치 확인)

| 상 | 현금 | 부상품 |
|---|---|---|
| 카테고리 1 최우수 (VALORANT) | $6,000 | $100 Cloud9 스토어 기프트카드, JetBrains All Products Pack 1년 100% 할인, GRID Premium Media Package 1년, GDC 티켓 1장 + 샌프란시스코 왕복 이코노미 항공 + 호텔(최대 5박, 주최자 선정) |
| 카테고리 1 준우승 | $2,000 | $100 기프트카드, All Products Pack 1년 |
| 카테고리 2 최우수 (LoL) | $6,000 | 위 최우수와 동일 |
| 카테고리 2 준우승 | $2,000 | 위 준우승과 동일 |
| 카테고리 3 최우수 (미니게임) | $6,000 | 위 최우수와 동일 |
| 카테고리 3 준우승 | $2,000 | 위 준우승과 동일 |
| 보너스: Best AI-Powered Workflow Story | $1,000 | $100 기프트카드, All Products Pack 1년 |

- 현금 합계: 6,000×3 + 2,000×3 + 1,000 = **$25,000** (규칙 표기 "Category Prizes – 24k cash" + "Bonus – 1k cash"와 일치).
- 1개 프로젝트는 카테고리상 1개 + 보너스 1개까지만 수상 가능.
- GDC 부상품은 팀이어도 1인분만 지급, 수상자가 1명을 지정. 미국 입국 비자/허가는 수상자 책임. GDC 불참 시 GDC 부상품만 포기하고 현금은 유지 가능.
- 상금은 수상자 확인(affidavit 등 Required Forms, 발송 후 10영업일 내 반환) 후 지급, 서류 접수 후 60일 내. 미국 외 거주자는 W-8BEN 제출 가능, 세금·송금 수수료는 수상자 부담. 원천징수 가능.

## 3. 참가 자격 — 한국 거주자 가능 ✅ (공식 규칙 §3 확인)

- **가능:** 거주지 기준 성년(한국 만 19세) 이상 개인, 성년자로 구성된 팀, 법인/단체. 개인은 복수 팀 참가 및 개인 참가 병행 가능.
- **제외 국가 명단:** "미국법 또는 현지법상 참가·수상이 금지된 국가" — 예시로 **Brazil, Quebec, Russia, Crimea, Cuba, Iran, North Korea** 및 미국 OFAC 전면 제재국. **한국(South Korea)은 명단에 없음.** 따라서 한국 거주 Park은 참가 가능으로 판단됨 (단, 최종 해석은 주최자/Devpost 재량 — 규칙 원문 표현).
- **기타 제외:** 주최·운영·후원사(Cloud9, Devpost, JetBrains, GRID) 임직원·관계자 및 직계가족/동거인, 심사위원 및 그 고용주, 대회 설계·제작·홍보 관련자.
- **참가비 없음.** 구매·결제가 당첨 확률에 영향 없음.

## 4. 주제 / 카테고리 / 제출 요건 / 심사 기준

### 카테고리
1. **Cat 1 (VAL/GC): VALORANT Tactical Scouting, Utility Placement & Operator Profiler** — 코치가 VOD 수동 리뷰를 줄이도록 상대 유틸리티·무기 성향 시각화. 블루프린트: (a) Utility Placement & Ability Analysis Engine (Cypher 트랩와이어, Killjoy 봇 등 배치형 유틸리티 우선), (b) Operator Tendency & Sniper Profiler. GRID 텔레메트리 제공되나, 능력 최종 착탄 위치는 GRID가 명시 제공하지 않으므로 정확한 재구성은 요구되지 않음.
2. **Cat 2 (LoL): Macro Scouting & Draft Management System** — 스프레드시트 혼란 제거, 매크로 전략·드래프트 준비 가속. 블루프린트: (a) Automated Macro Scouting Tool, (b) Modular Draft Organizer (Fearless Draft 규칙 지원, Game 3/5 챔피언 풀 축소 반영). GRID 데이터 선택 사항.
3. **Cat 3 (Event Mini Game)** — Cloud9 부스용 미니게임, 3분 이내 세션, 마우스-only/방향키 등 직관적 조작, 반복 플레이·깨끗한 리셋, 오프라인 로컬 리더보드 가점. Rider 권장. Riot IP를 차용하면 원작 재현이 아닌 오리지널 명칭·아트·자산 사용 + Riot 개발자 정책 준수 필수.

**보너스:** Best AI-Powered Workflow Story — JetBrains IDE/Junie/Air로 어떻게 빌드했는지 사례 연구/블로그/소셜 포스트/짧은 영상/레포 내 문서(`AI_SHOWCASE.md`)로 제출, 메인 제출과 함께.

### 제출 요건 (공식 규칙 §4 + Submission Specifics)
- 작동하는 프로젝트 링크(웹은 데모 링크, 그 외는 심사자 접근 가능 빌드) + **공개 코드 레포**(GitHub/GitLab/Bitbucket, 오픈소스 라이선스 파일 포함, About에 표시) + **데모 영상 3분 이내, YouTube 공개** + 텍스트 설명(JetBrains 도구 사용 내역 포함) + Methodology Write-up + 카테고리 선택 (+ 보너스 링크 선택).
- `.idea`, `.junie`, `.air` 폴더 커밋 권장 (JetBrains 사용 증거).
- 신규 제작 또는 대회 기간 중 대폭 업데이트된 프로젝트만 가능 (버그 수정·문서 변경만으로는 불충분).
- 모든 제출 자료는 영어 또는 영어 번역 제공. 제3자 SDK/API/데이터 권리 보유 필요, Riot 타이틀 관련 시 Riot 개발자 정책 준수.
- 제출은 마감 전 Devpost에서 초안 저장 가능, 마감 후 변경 불가(침해·개인정보 등 주최자 허용 수정만 예외).
- 복수 제출 가능하나 각 제출은 실질적으로 달라야 함.

### 심사 기준 (공식 규칙 §6)
- **1단계:** Pass/Fail — 주제 적합성 + JetBrains 도구 적용 여부.
- **2단계:** 5개 기준 **동등 가중치** — (1) Technological Implementation (JetBrains 활용 깊이, 실제 동작하는 비중 있는 구현), (2) Design (완결된 제품 경험), (3) Potential Impact (실제 대상의 실제 문제 해결), (4) Quality of the Idea (창의성·신규성), (5) Presentation (영상이 종단 동작을 명확히 보여주는지, 문제·대상·이유 전달). 동점 시 1번 기준부터 순차 비교, 이후 심사위원 투표.
- 보너스 심사: JetBrains IDE/Junie/Air 사용을 얼마나 명확·완전하게 보여주는지.

### GRID 데이터
- 공식 VALORANT/LoL 데이터, **전 카테고리 선택 사항**. 스타터 레포(공개): `cloud9esports/stl-hackathon-2026-grid-starter` (Devpost 메인 페이지 링크 경유, 2차 출처 README에서 확인 — 레포 자체의 파일 목록/라이선스는 미확인).
- GRID 데이터 사용 시 라이선스 준수: 원본(raw) 파일은 레포에 커밋 금지. 본 프로젝트 `.gitignore`에 반영 완료.

## 5. 아이디어 및 카테고리 선택

**선택: Category 2 (LoL) — "C9 Draft Room"** (1순위). 이유:
- Park 강점(AI 에이전트·웹앱·자동화)과 직결: 드래프트는 데이터 집계 + 규칙 기반 브리핑 생성 + 대시보드 UI의 조합으로, 게임 엔진 지식이 필요 없음.
- Cat 1은 VALORANT 맵 좌표·유틸리티 도메인 지식 의존도가 높고, Cat 3 미니게임은 게임 개발(Rider/Unity 등)이 주력이라 Park 강점과 거리가 있음.
- 심사 기준이 명시 요구하는 "데이터 기반 How-to-Win 인사이트"와 "Fearless Game 3/5 대응"을 제품의 차별점으로 삼을 수 있음.

**제품:** 상대 픽/밴 성향 + 매크로(첫 Herald/Dragon, 정글 동선) 분석 → 밴 추천 → Fearless 시리즈 시뮬레이터(풀 축소·얇은 역할 경고) → 규칙 기반 Anti-Strat 브리핑 자동 생성(복사/다운로드) → GRID 집계 CSV 로컬 임포트.

**경쟁 상황 (주의):** Cat 2에 이미 공개된 경쟁작이 최소 2개 확인됨 — `fearless-scout`(실제 GRID 데이터 745 시리즈/1,697경기 연동 주장, GitHub Pages 데모)와 `draftledger`(GRID 집계 데이터 기반). 따라서 **단순 성향 테이블만으로는 차별화 불가**. 본 프로젝트의 차별화 축: (a) Anti-Strat 브리핑 생성기(숫자 인용 + 매크로 대응까지 한 장 요약), (b) Fearless 박빙 역할 경고, (c) GRID CSV 드롭인 교체 구조. **다음 단계의 승부처는 실제 GRID 데이터 연동**(집계 파이프라인)과 데모 영상 품질이다. 경쟁작의 GRID 경기 수 등 수치는 해당 레포 README 주장으로, 직접 검증하지 않음.

**대안 아이디어 (보류):** Cat 1 Operator Profiler — VALORANT 맵 히트맵 + 경제 추적. Cat 2가 막히거나 GRID LoL 데이터 확보가 어려울 경우에만 검토. Cat 3은 Park 강점과 안 맞아 제외.

## 6. 개발 진척 (2026-12-11)

| 항목 | 상태 |
|---|---|
| 공식 규칙·마감·상금·자격 검증 | ✅ 완료 (본 문서 §1–4, 출처 링크 포함) |
| 아이디어 선정 (Cat 2) | ✅ 완료 (§5) |
| MVP v0.1.0 → v0.4.0 `app/` (index.html + styles.css + data.js + app.js) | ✅ 완료 — v0.4 (Loop 3): 양측 Fearless(게임별 ours/theirs 픽, 시리즈 승률 휴리스틱 50%→51.8%→57.6%), 게임별 매크로 타임라인 차트(§8, 12경기, 평균 31.3분, Herald streak ×3). v0.3: 시리즈 뷰 + 구조화 브리핑. v0.2: GRID 집계 CLI `grid/`, Wilson CI, per-game Fearless + save list, 매크로 바, `docs/` 제출 팩 |
| 로직 테스트 `node app/tests/test_logic.js` | ✅ 135개 assertion 통과 (v0.4.0, Loop 3 기준; jsdom DOM 스모크 별도 통과 — 타임라인 12행, 양측 픽 클릭, 시리즈 승률 50%→51.8%, 리셋) |
| README / AI_SHOWCASE.md(초안) / LICENSE(MIT) / .gitignore(GRID 원본 제외) / `.idea/misc.xml` | ✅ 완료 |
| 실제 GRID 데이터 연동 | ⬜ 미착수 — Park 등록 후 스타터 레포 클론·집계 필요 (아래 Park 단계 참조) |
| 공개 GitHub 레포 + 배포 데모 링크 | ⬜ 미착수 — repo는 푸시 준비 완료(`git init` + remote `https://github.com/jisngprk/c9-draft-room`, 커밋됨, 푸시 미실행 — Park의 repo 생성 + 인증 대기). 상세는 `PHASE2.md` EVALUATION LOOP 참조 |
| 데모 영상(≤3분, YouTube 공개) | ⬜ 미착수 — Park 직접 단계 (녹화·업로드) |
| Devpost 등록·제출 | ⬜ 미착수 — Park 직접 단계 (절대 대행하지 않음) |

**재활용 자산 관련 정정:** 과업 지시문의 경로 `~/workspace/code/amplify-rentcheck/`와 `~/workspace/code/codegeist-msp-jira/`는 존재하지 않음. 실제 위치는 `~/workspace/goals/kaggle-ai-5-1/code/amplify-rentcheck/`와 `~/workspace/goals/kaggle-ai-5-1/code/codegeist-msp-jira/`이며, RentCheck의 패턴(의존성 없는 바닐라 JS, 규칙 기반 스코어링 + 사유 명시, Node 테스트 구조)을 본 MVP의 설계에 반영했음. 코드 복사는 하지 않았고 구조만 참조했음.

**JetBrains 도구 사용 관련 정직한 기록:** 본 MVP는 에이전트 세션에서 바닐라 JS로 작성됐고, WebStorm 프로젝트 구조(`.idea/` 커밋)로 정리했음. Junie/Air는 아직 실제 사용 전이므로 사용했다고 주장하지 않음. `AI_SHOWCASE.md`는 초안 상태이며, Park이 등록 후 트라이얼 코드를 받아 실제 Junie/Air로 1회 이상 반복한 뒤에 보너스 제출용으로 완성해야 함.

## 7. Park 직접 단계 (에이전트가 절대 하지 않음)

1. **Devpost 계정 + 대회 등록:** https://cloud9.devpost.com/ 에서 "Join Hackathon" 클릭 → 무료 Devpost 계정 생성/로그인. (마감 2027-01-13 04:00 KST 전, 가급적 즉시 — JetBrains 코드 수령에 최대 5영업일 소요)
2. **JetBrains 트라이얼 코드 수령·활성화:** 등록 후 이메일로 All Products Pack 코드 1개 + AI Ultimate 코드 1개 수령(재고 소진 시까지). AI Ultimate 활성화에는 All Products Pack 라이선스/트라이얼/EAP 필요, 학생 라이선스는 불가. 코드 도착을 확인하고 WebStorm에 적용할 것.
3. **GRID 데이터 확보:** `cloud9esports/stl-hackathon-2026-grid-starter` 클론 → LoL 데이터 집계 → `team,champion,picks,bans,wins,games` CSV 형태로 변환해 앱 임포트 기능으로 검증 (원본 파일은 절대 공개 레포에 커밋 금지).
4. **Cloud9 Discord 참가(선택이나 권장):** 오피스아워·도움 채널. https://cloud9.devpost.com/ 경유 링크(c9.gg) 확인 필요 — 초대 링크 유효성은 미확인.
5. **공개 GitHub 레포 생성 + 코드 푸시:** `~/workspace/hackathons/cloud9-jetbrains/` 내용을 푸시, MIT LICENSE 포함, `.idea` 포함. (레포 생성·푸시는 Park 계정으로 직접)
6. **데모 배포:** 정적 호스팅(GitHub Pages 등)에 `app/` 배포해 심사자 접근 링크 확보.
7. **데모 영상 제작·YouTube 공개 업로드(≤3분):** 앱 동작 종단 시연 + 문제/대상/해결 전달. Park 직접 녹화·업로드.
8. **Devpost 제출(마감 2027-01-13 04:00 KST 전):** "Enter a Submission"에서 카테고리 2 선택, 레포 링크·데모 링크·영상 링크·설명·Methodology·JetBrains 도구 설명 입력, 보너스는 `AI_SHOWCASE.md` 링크 첨부. 제출 버튼은 Park이 직접 누를 것.
9. **수상 시(해당 시):** Devpost/주최자 발송 Required Forms 10영업일 내 반환, W-8BEN(비미국 거주자) 등 세무 서류, GDC 참석 여부 확인(비자 포함, 본인 책임).

## 8. 다음 개발 단계 (에이전트 작업, 우선순위순)

1. GRID 집계 파이프라인: 스타터 레포 구조 확인 → `team,champion,picks,bans,wins,games` 집계 스크립트 작성 → 샘플 데이터와 교체 검증 (Park 등록 후).
2. Fearless 시뮬레이터 고도화: ✅ v0.4.0 완료 — Game별 양측 픽 입력 UI(ours/theirs 토글), 양측 풀 추적(ours/theirs 카운트), 시리즈 승률 휴리스틱 표시(50% + 50×상대 top-3 comfort 소진).
3. 매크로 타임라인 시각화: ✅ v0.4.0 완료 — 게임별 첫 오브젝트 타임라인 차트(§8). 단, 분 단위 타임라인은 불가 — 오브젝트 타임스탬프가 데이터에 없어 게임별 시퀀스만 표시하고 UI·문서에 명시함. 실제 GRID 타임라인의 앱 내 임포트는 미구현(CLI는 `grid/output/timeline.json` 생성).
4. 데모 영상 스크립트 초안 작성 (3분 구성: 문제 20초 → 성향 40초 → Fearless 40초 → 브리핑 40초 → JetBrains/GRID 40초).
5. 제출용 Methodology + Devpost 설명 문안 초안 작성 (영문).

## 9. 미확인 사항

- 이번 대회 참가자 수 약 2,077명 (지시문 수치; Devpost 페이지에서 검증 불가).
- 심사·발표 일시의 KST 환산은 `date` 명령으로 검증 완료 (§1 참조).
- GRID 스타터 레포의 실제 파일 구조·라이선스 조건·데이터 규모 (2차 출처 주장만 확인).
- Cloud9 Discord 초대 링크 유효성.
- JetBrains 트라이얼 코드 수령 소요(공식은 등록 후 5영업일 이내 이메일 수령).
- GDC 2027 일정·장소 세부 (규칙상 샌프란시스코 개최만 확인).

## 10. 파일 위치

- 본 리포트: `~/workspace/hackathons/cloud9-jetbrains/RESEARCH.md`
- 앱: `~/workspace/hackathons/cloud9-jetbrains/app/` (`index.html`, `styles.css`, `data.js`, `app.js`, `tests/test_logic.js`, `.idea/misc.xml`)
- `~/workspace/hackathons/cloud9-jetbrains/README.md`, `AI_SHOWCASE.md`(초안), `LICENSE`(MIT), `.gitignore`, `docs/GRID_REAL_DATA.md`(실제 GRID 교체 절차), `scripts/sync-grid-output.js`
