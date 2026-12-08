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

## 4. 현재 시뮬레이션 기준선 요약 (`scripts/results/lobby/pseudo.json`)

- **앙상블 설정**: `scale = 2` (`centeredMSE = 0.0027`), `n0 = 3000`, `minPairGames = 3000`, `ridgeLambda = 0.25`, `overlapFloor = 6`, `w = 0.3`
- **정확도 지표 (`ensemble`, 2,000판 `seeds 400–2399`)**:
  - 공개 55행 검증 MAE: **`0.775`** (`Spearman = 0.708`)
  - 로비 보정 세트: **`Spearman = 1.000`**, **`MAE = 0.836`**
  - 로비 검증 세트: **`Spearman = 0.500`**, **`MAE = 0.545`**
  - 전체 공개 덱(`n = 6`): **`Spearman = 0.657`**, **`MAE = 0.690`**
- **세트 19 덱별 2,000판 요약 (`scale = 2`, `ensemble`)**:
  - `s19-da-mel19-254` (`락 · 멜`): 평균 **3.47등** (Top 4 **68.0%**) | 평균 2★ 수 `3-2: 1.33 → 4-2: 2.38 → 5-1: 4.78` | `5-1` 캐리 2★ **57.4%**
  - `s19-hyperpop-ziggs` (`하이퍼팝 · 직스`): 평균 **3.78등** (Top 4 **62.5%**) | 평균 2★ 수 `3-2: 1.33 → 4-2: 4.86 → 5-1: 5.04` | `5-1` 캐리 2★ **99.9%**
  - `s19-choreographer-ahri` (`안무가 · 아리`): 평균 **4.37등** (Top 4 **52.5%**) | 평균 2★ 수 `3-2: 1.32 → 4-2: 2.24 → 5-1: 4.42` | `5-1` 캐리 2★ **49.6%**
  - `s19-classical-jhin` (`클래식 · 진`): 평균 **4.51등** (Top 4 **49.5%**) | 평균 2★ 수 `3-2: 1.19 → 4-2: 2.42 → 5-1: 4.69` | `5-1` 캐리 2★ **60.3%**
  - `s19-da-jinx19-1115` (`Ionic Spark · 징크스`): 평균 **4.95등** (Top 4 **42.6%**) | 평균 2★ 수 `3-2: 1.25 → 4-2: 1.64 → 5-1: 4.84` | `5-1` 캐리 2★ **64.0%**
- **단독 홀드아웃 3,000판 현재 체크섬 8개**:
  - `da-brambleback18-12222be6`: `21821d1d` (`unit 810/3000`, `item 2942/3000`)
  - `da-18-ahri-21947260`: `e93a8af3` (`unit 2527/3000`, `item 2282/3000`)
  - `da-18-alune`: `12cd9e4` (`unit 1287/3000`, `item 2516/3000`)
  - `s19-hyperpop-ziggs`: `cbaea65f` (`unit 2260/3000`, `item 2731/3000`)
  - `s19-da-mel19-254`: `a0291913` (`unit 2093/3000`, `item 2725/3000`)
  - `s19-classical-jhin`: `d3f8e69a` (`unit 2361/3000`, `item 2621/3000`)
  - `s19-da-jinx19-1115`: `34d70753` (`unit 2474/3000`, `item 2817/3000`)
  - `s19-choreographer-ahri`: `89eeb701` (`unit 2178/3000`, `item 2733/3000`)

---

## 5. 주요 실행 명령어 & 다음 작업 후보

### 자주 쓰는 명령어
```bash
npm install
npm run check                                                      # selfcheck.ts 전체 단위·불변식 검증
npm run build                                                      # tsc --noEmit && vite build
node --experimental-strip-types scripts/traceBuildupExample.ts     # seed=420 락·멜 한 판 풀 리플레이 추적
node --experimental-strip-types scripts/writePaths.ts              # buildupSim 변경 시 storedPaths 스냅샷 갱신
node --experimental-strip-types scripts/measurePseudoEnsemble.ts   # 홀드아웃 8개 + 스케일 보정 + 2,000판 5-way 로비 측정 (전체)
node --experimental-strip-types scripts/measurePseudoEnsemble.ts --ensemble-only --trials=500 --scale=2  # 빠른 실험용 (pseudo.json 미덮어씀)
```

### 다음 작업 후보 진행 현황
1. **[완료] 시뮬레이션 연산 속도 최적화 (~3.9~4.0배 단축, 홀드아웃 8개 체크섬 무변경 검증 완료)**:
   - `src/search/fieldStrength.ts`: 로스터 바인딩 시 기물별 공/방 측면 가중치·특성 인덱스 사전 컴파일 및 `fieldScore` / `traitCounts` 무할당(`Int32Array` 스크래치 버퍼) 전환, `compTraits` 캐싱, `milestoneBoardOkWithScore` 추가.
   - `src/search/buildupSim.ts`: 입력(`owned`, `completed`, `kept`, `level`, `unlockedStage`, `comp`, `guide`, 로스터/플래그) 자기검증형 `WeakMap` 보드 캐시(`fieldBoard` + `shopBoardInfo`), `computeFieldBoard`·`equipItems`·`randomOfCost` 내부 루프 할당 제거, `champSides`·`unlocksFor` 캐싱.
   - `scripts/measurePseudoEnsemble.ts`: `--ensemble-only`, `--mode=...`, `--trials=...`, `--fit-trials=...`, `--scale=...`, `--with-same`/`--no-same`, `--skip-holdout`, `--out=...`, `--write`/`--no-write`, `--help` CLI 옵션 추가 (부분 실행 시 `scripts/results/lobby/pseudo.json` 덮어쓰기 자동 방지).
2. **[완료] 시즌 표본 비례 정적 아이템 홀더 추천(`pickHolder` / `holderSampleGates`) 보강**:
   - `src/search/plan.ts`: 세트 18 기물당 평균 아이템 표본 수 대비 활성 시즌의 `unitItems()` 기물당 표본 비율로 `minCount`(`800` 상한, `20` 하한) 및 1~2코 우선 게이트 `earlyMinCount`(`3000` 상한, `50` 하한)를 비례 스케일링(`holderSampleGates`: 세트 18 `800 / 3000` 무변경, 세트 19 `20 / 50`).
   - 미보유 상태의 세트 19 해금 전용 기물(`SET19_UNLOCKS`)이 상점에서 등장하지 않음에도 정적 임시 홀더·앞라인·필러로 추천되지 않도록 `isRollableTemp` 필터를 적용하되, 이미 보유(`owned.has(id)`)한 해금 기물은 정상적으로 홀더 인식하도록 처리해 세트 19 `item-holder` 24개 전 덱(`0/24 → 24/24`) 정적 홀더 커버리지 확보 및 `selfcheck.ts` 불변식 추가.
