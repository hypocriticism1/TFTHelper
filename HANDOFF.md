# TFTHelper 작업 인계 문서 (`HANDOFF.md`)

이 문서는 로컬 작업 세션에서 **Google Antigravity 클라우드 환경(Remote Agent)**으로 대화 맥락을 손실 없이 이어받기 위해 작성되었습니다.

---

## 1. 저장소 및 브랜치 계보

- **원격 저장소**: `https://github.com/hypocriticism1/TFTHelper`
- **현재 최신 작업 브랜치**: **`agy/realistic-buildup-and-lategame`**
- **브랜치 진행 이력**:
  1. `origin/pr/14` (`3a8706a`) / `main` (`2319a3f`): 기존 베이스라인
  2. `agy/board-score-and-app-fixes` (`dd26c23`): `pseudoScore.ts` 수식·릿지 회귀·앙상블 정상화 및 웹앱 추천·홀더·UI 버그 수정
  3. `agy/scale-spread-and-live-combat-ui` (`f06f0fa`): 로비 스케일 평균 중심화 MSE(`scale = 2`) 보정으로 등수 압축 해결 + 웹앱 실시간 보드 전투력·업그레이드(`+Δ`) 패널 통합
  4. **`agy/realistic-buildup-and-lategame`** (`9548989`~): 2~3스테이지 필드 페어 킵(자연 2성작), 4-2+ 핵심 2성 리롤 & 9레벨 전환 & `α` 성급 반영, 미장착 비코어 완성템 자동 장착

---

## 2. 프로젝트 설계 원칙 및 검증 규칙 (필독)

1. **공개 데이터 기반 원칙**:
   - 임의의 비공개 확률이나 자의적인 배수를 발명하지 않고, 저장소에 기록된 공개 통계(`src/data/pseudoPublic.ts`, `src/data/combatRows.ts`, `src/data/set19Stats.ts`, `src/data/published.ts`)와 명시적 보정/검증 분할(`calibration` / `validation`)만 사용합니다.
   - 검증 덱(`validation`: `da-18-alune`, `s19-hyperpop-ziggs`, `s19-da-jinx19-1115`, `s19-choreographer-ahri`)은 `lobbyExcludeKey`를 통해 컴프 매칭 및 페어 통계에서 자기 자신의 유닛 세트를 제외해 데이터 누수(leakage)를 막습니다.
2. **필수 통과 검증**:
   - `npm run check` (`node --experimental-strip-types src/search/selfcheck.ts`): 전 시즌 데이터·경로 스냅샷·점수기·UI 추천 불변식(1,630+ 라인) 전체 검증.
   - `npm run build` (`tsc --noEmit && vite build`): strict TypeScript(`noUnusedLocals`, `noUnusedParameters` 활성화) 및 프로덕션 번들 검증.
   - 주의: `src/search/buildupSim.ts`의 상점/빌드업 행동을 변경한 경우에는 반드시 `node --experimental-strip-types scripts/writePaths.ts`를 실행해 `src/data/storedPaths.ts`, `storedPaths19.ts`, `matchedPath.ts`, `matchedPath19.ts` 스냅샷을 갱신해야 `selfcheck.ts`가 일치 여부를 통과합니다.

---

## 3. 지금까지 완료된 핵심 작업 상세

### Phase 1 — 보드 점수기 정상화 및 웹앱 수정 (`agy/board-score-and-app-fixes`)
- **`src/search/pseudoScore.ts`**:
  - 테이블별 가중평균(`TABLE_MEANS`) 정렬 및 유닛별 수축 기준선(`uStarBase`, `uItemBase`) 중심화로 다중 아이템 장착 시 유닛 기본 등수가 중복 가산되던 문제 해결.
  - 비양수 제약 릿지 회귀(`fitNonPositiveRidge`, 모든 양(+) 방향 피처의 등수 기울기 `<= 0` 강제) 도입 (`n0 = 3000`, `minPairGames = 3000`, `ridgeLambda = 0.25`).
  - 세트 19 레벨 4~7 구간 초반 테이블(`earlyUnits`)에서 최종 성급 테이블(`stars`)로 스테이지 `3.0 → 4.0` 선형 전환(`earlyBlendWeight`).
  - 스테이지 `3.5 → 4.5` 및 유닛 겹침(`overlapFloor = 6`)에 따른 연속 컴프 매칭 가중치 `α` 도입.
  - 보정 세트 표준화 기반 `stat + pseudo` 앙상블(`ensemblePlace`, `stat === null`인 세트 18 및 `로크`/`쉬바나` 포함 보드는 `pseudo`로 자동 폴백).
- **웹앱 버그 수정**:
  - `src/search/plan.ts`: `pickHolder`가 스냅샷 외 덱에서도 동적 `evidenceHolders`를 조회하도록 일원화.
  - `src/search/recommend.ts`: `2-1`, `3-2` 초반 스테이지에서 4·5코스트 밸류 덱이 `chaseClosed`로 닫히지 않도록 수정.
  - `src/data/shop.ts`: 시즌별 5코스트 풀 크기(`poolChampionCount`) 동적 반영.
  - `src/components/DeckView.tsx`, `vite.config.ts`: 아이템 조합 조언/메타 공방 비율 표시 복원 및 시즌 데이터 청크 분할.

### Phase 2 — 로비 스케일 압축 해결 및 실시간 전투력 UI 통합 (`agy/scale-spread-and-live-combat-ui`)
- **`src/search/lobbyHealth.ts` (`centeredPlaceMse`, `selectLobbyScale`)**:
  - 8인 닫힌 로비의 수학적 평균(`4.50등`)과 보정 덱 공개 평균 등수 간 오프셋 때문에 기존 raw MSE가 모든 승률을 50%로 뭉개는 경계값 `scale = 32`를 고르던 문제 해결.
  - 세트 내 평균을 뺀 편차 간 MSE(**within-set mean-centered MSE**)로 스케일을 선택해 `ensemble` 기준 **`scale = 2`** 확정 (등수 폭 `0.15등 → 2.06~2.16등` 복원).
- **`src/search/liveAdvice.ts` + `src/components/DeckView.tsx` + `src/App.tsx`**:
  - 현재 입력된 필드 기물·성급·대기석·보유 재료/완성템·스테이지 기준으로 예상 로비 등수, 전투력 점수, 구간 배지(`상위권`/`평균권`/`위험 구간`), 동일 단계 예상 승률, 스테이지별 표준 빌드업 목표 곡선을 표시하는 `LiveCombatPanel` 구현.
  - 즉시 실행 가능한 최우선 보드 강화 후보 Top 3(`아이템 제작`, `2성/3성 업그레이드`, `시너지 추가/교체`)와 각각의 점수 변화량(`+Δ점`) 및 예상 등수 변화를 계산해 UI에 연결.

### Phase 3 — 현실적인 초중반 페어 빌드업·후반 골드 소진·여분 완성템 장착 (`agy/realistic-buildup-and-lategame`)
- **`scripts/traceBuildupExample.ts`**:
  - 기존 엔진 코드를 수정하지 않고 Node `registerHooks`로 `playHealthLobby` 한 판의 `2-1, 2-5, 3-2, 3-5, 4-2, 4-5, 5-1` 및 종료 보드를 추적 출력하는 리플레이 도구 (`--scan`, `--seed=420`).
- **`src/search/buildupSim.ts`**:
  1. **2~3스테이지 필드 기물 페어 킵 (`2-1 ~ 3-7`)**: 필드에 올라간 1~3코스트 1성 기물(임시 홀더·앞라인 우선) 및 대기석 페어를 `10/20/30/40/50G` 이자 경계(`interestFloor`)와 대기석 9칸(`BENCH_SLOTS = 9`) 한도 안에서 매수해 자연 2성작 달성. `4-2` 피벗 시 비코어 임시 기물 자동 매각 및 정석 고코스트 파츠 우선 배치(`pivotReady`).
  2. **4-2+ 핵심 2성 완성 리롤 & 후반 골드 소진 (`applyLateStageShop`)**:
     - 패스트 8 캐리 보유 상한을 `1장` → `3장(2성)`으로 상향하고, 가이드 레벨 도달 후 `boardReady` 기준을 **메인 캐리 2성 + 도달 가능한 메인 탱커 2성**으로 상향.
     - `4-2` `split`에서 4코스트+ 캐리 덱이 레벨업 비용을 감당할 수 있으면 **8레벨을 먼저 달성(4코 확률 10%→22%)**한 뒤 롤다운.
     - 가이드 종료 후(`4-5+`) 체력 위험(`HP <= 35`, `HP <= 20` 올인) 또는 `5-1+` 과다 골드 보유 시 코어 2성 완성까지 리롤하고, 코어 2성 안정화 후에는 **9레벨 업그레이드(`level`)** 및 잔여 코어 2성 마무리로 전환.
  3. **미장착 비코어 완성템 자동 장착 (`itemHolders`)**: 코어템 배정 뒤 남는 완성템(`워모그의 갑옷`, `거인 학살자` 등)을 역할(`tank` → 앞라인, `damage` → 딜러)과 빈 슬롯에 맞춰 자동 배정.
- **`src/search/liveAdvice.ts` & `src/search/pseudoScore.ts`**:
  - `liveAdvice.ts` `assignGearToField`에서 `상징 → 캐리 코어 → 탱커 코어 → 여분 완성템` 순으로 정렬 배정해 비코어템이 캐리 코어 슬롯을 가로채던 버그 수정.
  - `pseudoScore.ts`에서 6번째 이후 추가 장착 완성템 슬롯 보너스 반영 + `matchedBlend`에 코스트 가중 성급 완성도(`starReadiness`) 및 `coreStarDifferential` 도입(1성 4코 피벗 보드의 `α = 1.0` 무임승차 차단).

---

## 4. 현재 시뮬레이션 기준선 요약 (`ensemble`, `scale = 2`)

- **앙상블 설정**: `scale = 2` (`centeredMSE = 0.0118`), `n0 = 3000`, `minPairGames = 3000`, `ridgeLambda = 0.25`, `overlapFloor = 6`, `w = 0.3` (`>=8`기물 & Stage 4→5 선형 반영)
- **정확도 지표 (`ensemble`, 미공개 평가 시드 `400–899` 500판 / 이전 2,000판 대비)**:
  - 공개 55행 검증 MAE: **`0.775`** (`Spearman = 0.708`, 8기물 Stage-5 보드 무교란 유지)
  - 로비 보정 세트(`n = 3`): **`Spearman = 1.000`**, **`MAE = 0.812`** (이전 `0.836`)
  - 로비 검증 세트(`n = 3`): **`Spearman = 1.000`** (이전 `0.500`), **`MAE = 0.476`** (이전 `0.545`)
  - 전체 공개 덱(`n = 6`): **`Spearman = 0.771`** (이전 `0.657`), **`MAE = 0.644`** (이전 `0.690`)
- **덱별 500판 로비 요약 (`seeds 400–899`, `scale = 2`, `ensemble`)**:
  - `da-brambleback18-12222be6` (`덩굴정령 · 파수꾼 · 조약돌`): 평균 **5.74등** (Top 4 **24.2%**) | 4-2 평균 HP **35.1** | `5-1` 캐리 2★ **54.0%**
  - `da-18-ahri-21947260` (`아리 · 세트 · 라칸`): 평균 **4.63등** (`pub = 5.46`, Top 4 **45.8%**) | 4-2 평균 HP **43.3** | `5-1` 캐리 2★ **40.6%**
  - `da-18-alune` (`선봉대 알룬`): 평균 **4.14등** (`pub = 3.57`, Top 4 **58.0%**) | 4-2 평균 HP **42.3** | 평균 2★ `3-2: 1.31 → 4-2: 2.02 → 5-1: 2.65`
  - `s19-da-mel19-254` (`락 · 멜`): 평균 **3.67등** (`pub = 4.42`, Top 4 **63.8%**) | 4-2 평균 HP **43.3** | `5-1` 캐리 2★ **50.9%**
  - `s19-hyperpop-ziggs` (`하이퍼팝 · 직스`): 평균 **4.27등** (`pub = 4.60`, Top 4 **54.0%**) | 4-2 평균 HP **39.1** | `5-1` 캐리 2★ **96.4%**
  - `s19-classical-jhin` (`클래식 · 진`): 평균 **4.48등** (`pub = 5.34`, Top 4 **51.2%**) | 4-2 평균 HP **40.9** | `5-1` 캐리 2★ **35.3%**
  - `s19-choreographer-ahri` (`안무가 · 아리`): 평균 **4.75등** (Top 4 **43.0%**) | 4-2 평균 HP **37.4** | `5-1` 캐리 2★ **53.3%**
  - `s19-da-jinx19-1115` (`Ionic Spark · 징크스`): 평균 **4.79등** (`pub = 5.32`, Top 4 **44.4%**) | 4-2 평균 HP **39.8** | `5-1` 캐리 2★ **34.9%**
- **단독 홀드아웃 3,000판 현재 체크섬 8개** (동결된 공개 스냅샷 `src/data/holdoutCards.ts`는 별도 유지):
  - `da-brambleback18-12222be6`: `7f56292b` (`unit 590/3000`, `item 2952/3000`)
  - `da-18-ahri-21947260`: `c0be9ca2` (`unit 1831/3000`, `item 2327/3000`)
  - `da-18-alune`: `d9d1bb6b` (`unit 1296/3000`, `item 2503/3000`)
  - `s19-hyperpop-ziggs`: `177917bf` (`unit 1144/3000`, `item 2735/3000`)
  - `s19-da-mel19-254`: `dbd5f533` (`unit 2095/3000`, `item 2733/3000`)
  - `s19-classical-jhin`: `e5a6c72c` (`unit 1717/3000`, `item 2653/3000`)
  - `s19-da-jinx19-1115`: `45d41795` (`unit 1527/3000`, `item 2810/3000`)
  - `s19-choreographer-ahri`: `84d3f1dd` (`unit 2075/3000`, `item 2726/3000`)

---

## 5. 주요 실행 명령어 & 완료된 후속 작업

### 자주 쓰는 명령어
```bash
npm install
npm run check                                                      # selfcheck.ts 전체 단위·불변식 검증
npm run build                                                      # tsc --noEmit && vite build
node --experimental-strip-types scripts/traceBuildupExample.ts     # seed=420 락·멜 한 판 풀 리플레이 추적
node --experimental-strip-types scripts/searchLobbyActions.ts      # 보정 시드(0..399) 로비 평균 등수 기준 빌드업 스케줄 탐색
node --experimental-strip-types scripts/writePaths.ts              # buildupSim / bestActions 변경 시 storedPaths 스냅샷 갱신
node --experimental-strip-types scripts/measurePseudoEnsemble.ts   # 홀드아웃 8개 + 스케일 보정 + 2,000판 5-way 로비 측정 (전체)
node --experimental-strip-types scripts/measurePseudoEnsemble.ts --ensemble-only --trials=500  # 빠른 검증용 (pseudo.json 미덮어씀)
```

### 후속 작업 완료 내역
1. **[완료] 시뮬레이션 연산 속도 최적화 (~3.9~4.0배 단축)**:
   - `src/search/fieldStrength.ts`: 로스터 바인딩 시 기물별 공/방 측면 가중치·특성 인덱스 사전 컴파일 및 `fieldScore` / `traitCounts` 무할당(`Int32Array` 스크래치 버퍼) 전환, `compTraits` 캐싱, `milestoneBoardOkWithScore` 추가.
   - `src/search/buildupSim.ts`: 입력(`owned`, `completed`, `kept`, `level`, `unlockedStage`, `comp`, `guide`, 로스터/플래그) 자기검증형 `WeakMap` 보드 캐시(`fieldBoard` + `shopBoardInfo`), `computeFieldBoard`·`equipItems`·`randomOfCost` 내부 루프 할당 제거, `champSides`·`unlocksFor` 캐싱.
   - `scripts/measurePseudoEnsemble.ts`: `--ensemble-only`, `--mode=...`, `--trials=...`, `--fit-trials=...`, `--scale=...`, `--with-same`/`--no-same`, `--skip-holdout`, `--out=...`, `--write`/`--no-write`, `--help` CLI 옵션 추가 (부분 실행 시 `scripts/results/lobby/pseudo.json` 덮어쓰기 자동 방지).
2. **[완료] 시즌 표본 비례 정적 아이템 홀더 추천(`pickHolder` / `holderSampleGates`) 보강**:
   - `src/search/plan.ts`: 세트 18 기물당 평균 아이템 표본 수 대비 활성 시즌의 `unitItems()` 기물당 표본 비율로 `minCount`(`800` 상한, `20` 하한) 및 1~2코 우선 게이트 `earlyMinCount`(`3000` 상한, `50` 하한)를 비례 스케일링(`holderSampleGates`: 세트 18 `800 / 3000` 무변경, 세트 19 `20 / 50`).
   - 미보유 세트 19 해금 전용 기물(`SET19_UNLOCKS`)을 정적 임시 홀더·앞라인·필러 추천에서 제외하되 이미 보유한 해금 기물은 정상 홀더 인식하도록 처리해 세트 19 `item-holder` 24개 전 덱(`24/24`) 정적 홀더 커버리지 확보.
3. **[완료] 기물 수·초중반 성급 전투력 단조성 보정 및 8인 로비 평균 등수(`meanPlace`) 기반 빌드업 스케줄 전환**:
   - `src/search/pseudoScore.ts` & `src/search/liveAdvice.ts`: 보정 분할 평균 기물 기본/성급 체력 × 고정 `statFit` 체력 기울기(`computeSlotScale`)로 필드 슬롯 차등(`(n - expectedUnits) * perSlot`) 및 2~3스테이지 성급 체력·초반 기물 리프트(`boardSizeAndEarlyLift`)를 도출하고, 8기물 Stage-5에서 학습된 `stat` 회귀 가중치가 `>=8`기물 & Stage 4+에서만 반영되도록 게이팅(`ensemblePlace`). 8기물 Stage-4+ `COMBAT_ROWS` 55행 예측값은 100% 무변경(`validation MAE = 0.775`, `Spearman = 0.708`)을 유지하면서 `3-2`/`4-2` 4→9기물 투입 및 `2-5` 1★→2★ 업그레이드 단조 증가 불변식을 `selfcheck.ts`에 추가.
   - `src/search/buildupSim.ts`: 로비 대국(`lobbyHp !== undefined`)에서 `2-5`/`3-2`/`3-5` 연승 푸시·체력 방어 자동 레벨업, 가이드 이후 미도달 레벨 추격, 그리고 목표 레벨(`capLevel = max(guide.level, comp.units.length)`)에 조기 도달한 고골드 판에서 코어 완성 전 9레벨 XP로 골드가 소진되지 않도록 `level`/`split` 보호 로직 추가.
   - `scripts/searchLobbyActions.ts` + `src/data/bestActions.ts`, `src/data/bestActions19.ts`, `storedPaths*.ts`, `matchedPath*.ts`: 단독 덱 완성 카운트(`countChain`) 대신 **보정 시드(`0..399`) 8인 로비 평균 등수(`meanPlace`, `ensemble`, `scale = 2`) 최소화**(템플릿 최대 완성률 50% 하한 `chainFloor` + `item-holder` 2스테이지 리롤 금지 제약)로 Best-Response 2패스 재탐색하여 `3-5` Lv.5 125G 저축형 그리디 루트를 표준 패스트-8 템포 곡선으로 교체. 미공개 시드(`400..899`) 로비 검증 Spearman `0.500 → 1.000`, 전체 공개 덱 Spearman `0.657 → 0.771` 달성.
4. **[완료] 8레벨 완성 이후 1등 마감(Post-Completion 1st-Place Cap) 엔진 및 19.2 패치 메타 반영**:
   - **7골드 해금 피니셔 4종 복원** (`src/data/types.ts`, `scripts/fetch-seasons.mjs`, `src/data/seasons/set19.ts`): `Champion`에 `shopGold?: number`를 추가하고, `cost: 5, shopGold: 7`인 세트 19 7골드 해금 피니셔 4종(`DA_BaronNashor19` 내셔 남작, `DA_Rakan19` 라칸, `DA_Smeech19` 스미치, `DA_Sona19` 소나)과 고유/콜라보 특성 4종을 복원(`SET19_UNLOCKS` 초기 상점 풀 제외 유지).
   - **19.2 패치 후반 캡·서브 캐리·3성 피니시 데이터셋** (`src/data/lateCaps.ts`): MetaTFT 19.2 클러스터(`cluster_id = 431`, 2026-12-17 KST 조회) 기반으로 세트 19 전 덱(34종)의 종료 레벨별 평균 등수(`finalLevels`), 9·10레벨 투입/교체 피스(`capOptions`), 서브 캐리 제작 아이템(`subCarries`), 고성급 승리 플랜(`winOuts`)을 구조화(컴프 매칭 평균 등수에는 미주입해 검증 누수 차단).
   - **후반 점수기 및 3-Way 1등 마감 시뮬레이터** (`src/search/pseudoScore.ts`, `src/search/buildupSim.ts`, `src/data/set19Unlocks.ts`):
     - `COMBAT_ROWS` 55행 예측값을 100% 보존하면서 9·10번째 캡 유닛 한계 기여(`extraCapDifferential`), 실시간/로비 5코 1★→2★ 리프트, 4·5코 3★ 계층적 경험적 베이즈 풀링(`buildHighCostThreeStarPrior`) 추가.
     - 로비 전용(`inLobby = true`, 단독 `STORED_PATHS*` / `holdoutCards.ts` 100% 무변경)으로 `5-1+` 해금 지속 판정(`스미치` 9레벨+ 비고유 9특성, `라칸` 8레벨+ 4연승/3연패), 9→10레벨 확장 및 캡 피스 매수/밸류 스왑, 정밀 서브 캐리 아이템 배정, 비경합(`have + pool >= 9`) 4코스트 3★ 스카우팅·롤다운 구현.
   - **웹앱 UI & 19.2 패치 신규 급부상 메타 덱 9종 추가** (`src/search/liveAdvice.ts`, `src/components/DeckView.tsx`, `src/data/seasons/set19.ts`, `src/data/set19Unlocks.ts`, `docs/SET19_PATCH19_2_MASTER_GUIDE.md`):
     - `liveAdvice.ts` 및 `DeckView.tsx`에 `"8레벨 완성 이후 1등 고점 플랜"`(9·10레벨 캡 추천, 서브 캐리 빌드, 비경합 4코 3★ 각) 통합.
     - `api.tft.tools/team-compositions/1/16250`(19.2 다이아+) 기준 급부상 메타 덱 9종(`경호대 · 잭스 · 세라핀`, `무법자 · 키아나 · 이블린`, `비치 팝 · 애쉬 · 애니`, `일류 비트 · 드레이븐`, `전쟁기계 · 베인 · 자크`, `신속타격대 · 케일 · 멜`, `고풍 · 자야 · 오공`, `재즈 · 아리 · 유미`, `펜타킬 · 모데카이저 · 멜`)과 `ko.js`/`data.js` 공식 해금 조건(`Req. Lvl` 포함) 추가.

