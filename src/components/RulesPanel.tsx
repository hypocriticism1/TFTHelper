import {
  BEAM_WIDTH,
  BENCH_CARRY_FRAC,
  BENCH_COMP_FRAC,
  BUY_ODDS_MIN,
  CARRY_BOARD_BONUS,
  CARRY_ODDS_MIN,
  CARRY_STAR_MULT,
  FOCUS_TRAIT_MULT,
  GOLD_SMOOTHING,
  ITEM_FIT,
  OFF_COMP_STAR_MULT,
  OFF_TRAIT_MULT,
  SHOP_ODDS,
  STAR_VALUE,
  WEIGHTS,
  XP_TO_NEXT,
} from "../data/rules.ts";

const WEIGHT_ROWS = [
  { key: "trait", label: "특성 구간", weight: WEIGHTS.trait },
  { key: "item", label: "캐리 장비 적합", weight: WEIGHTS.item },
  { key: "star", label: "기물 성급", weight: WEIGHTS.star },
  { key: "gold", label: "골드 효율", weight: WEIGHTS.gold },
] as const;

export function WeightTable() {
  return (
    <table className="weight-table">
      <caption className="sr-only">근사 점수 가중치. 합계 100. 승률이 아닙니다.</caption>
      <thead>
        <tr>
          <th scope="col">항목</th>
          <th scope="col">가중치</th>
        </tr>
      </thead>
      <tbody>
        {WEIGHT_ROWS.map((row) => (
          <tr key={row.key}>
            <th scope="row">{row.label}</th>
            <td>{row.weight}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function RulesPanel() {
  const levels = Object.keys(SHOP_ODDS).map(Number);
  return (
    <details className="rules">
      <summary>이 점수가 보는 것과 단순화한 규칙</summary>
      <div className="rules-body">
        <p>
          네 가지를 0에서 1로 맞춘 뒤 가중치를 곱해 100점 만점의 근사 점수로 만듭니다. 높을수록 이 앱이 정해 둔 기준 보드에
          가깝다는 뜻입니다. 승률, 전투력, 모든 상점 경우를 뒤진 최적이 아닙니다.
        </p>
        <WeightTable />
        <ul>
          <li>
            특성: 발동된 구간 번호의 제곱 × 10. 그 덱이 노리는 특성은 ×{FOCUS_TRAIT_MULT}, 나머지 특성은 ×{OFF_TRAIT_MULT}.
            첫 구간에 못 미치면 (현재 인원 / 첫 구간) × 2만 줍니다. 추천 캐리가 보드에 있으면 +{CARRY_BOARD_BONUS}.
          </li>
          <li>
            장비: 추천 완성템 3개. 이미 갖고 있으면 {ITEM_FIT.done}, 재료가 둘 다 있으면 {ITEM_FIT.craft}, 하나만 있으면{" "}
            {ITEM_FIT.half}. 같은 재료를 두 템에 동시에 쓰지 않습니다.
          </li>
          <li>
            성급 가치는 1성 {STAR_VALUE[1]}, 2성 {STAR_VALUE[2]}, 3성 {STAR_VALUE[3]}이고 여기에 코스트를 곱합니다. 판매
            골드(1/3/9)와는 별개입니다. 캐리는 ×{CARRY_STAR_MULT}, 덱 밖 기물은 ×{OFF_COMP_STAR_MULT}. 대기석의 캐리
            재료는 ×{BENCH_CARRY_FRAC}, 그 외 우선 기물은 ×{BENCH_COMP_FRAC}.
          </li>
          <li>
            골드 효율: (특성 원점수 + 성급 원점수) / (기물 구매·판매 순골드 + {GOLD_SMOOTHING}) 을, 그 덱 기준 보드의 같은
            식으로 나눕니다. 경험치 비용은 여기 넣지 않고 레벨 행동에 따로 적습니다.
          </li>
        </ul>
        <h3>경로를 고르는 방식</h3>
        <p>
          지금 기물을 구매 없이 다시 배치해 네 덱의 근사 점수를 비교하고, 가장 높은 덱 하나만 따라갑니다. 레벨마다 구매 안
          함, 유력 기물 하나 또는 둘, 덱 밖 1성 판매 후 구매, 리롤 캐리는 한 번에 최대 3장까지를 비교합니다. 그중 상위{" "}
          {BEAM_WIDTH}개 상태만 다음 레벨로 넘깁니다. 한 레벨이 끝나면 그 점수가 높은 갈래로 이어 가고, 앞 레벨로 되돌아가지
          않습니다.
        </p>
        <p>
          캐리 구매는 단순 상점 확률이 {CARRY_ODDS_MIN}% 미만이면 제안하지 않습니다. 그 외 기물은 {BUY_ODDS_MIN}% 미만이면
          제안하지 않습니다. 보드는 같은 챔피언을 한 명만 올리고, 낮은 성급은 대기석의 합성 재료로 둡니다. 같은 기물 같은
          성급이 3장 있으면 합성합니다.
        </p>
        <h3>단순 상점 확률 (%)</h3>
        <p>이 확률표는 이 실험에 적어 둔 단순 숫자입니다. 외부에서 수집하거나 확인한 날짜는 없습니다. 칸 하나는 그 코스트가 나올 확률입니다.</p>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">레벨</th>
                <th scope="col">1코</th>
                <th scope="col">2코</th>
                <th scope="col">3코</th>
                <th scope="col">4코</th>
                <th scope="col">5코</th>
              </tr>
            </thead>
            <tbody>
              {levels.map((level) => (
                <tr key={level}>
                  <th scope="row">{level}</th>
                  {SHOP_ODDS[level].map((odds, index) => (
                    <td key={index}>{odds}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3>경험치 골드</h3>
        <p>
          4골드에 경험치 4라서, 빈 막대를 채우는 골드와 경험치 숫자가 같습니다. 라운드마다 들어오는 경험치 2는 빼지
          않았습니다. 그래서 실제보다 경험치를 비싸게 봅니다.
        </p>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">현재 레벨</th>
                <th scope="col">다음 레벨까지 골드</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(XP_TO_NEXT).map(([level, cost]) => (
                <tr key={level}>
                  <th scope="row">{level}</th>
                  <td>{cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3>넣지 않는 것</h3>
        <p>
          증강, 수호령, 실제 상점 리롤, 이자 수입, 연승·연패, 전투 결과, 아이템 장착 위치, 프라이팬 상징, 라이브 게임
          데이터. 판매 골드는 코스트 × 1성 1, 2성 3, 3성 9입니다. 보드 칸 수는 레벨과 같고 10레벨이 10칸입니다. 대기석은
          9칸입니다.
        </p>
      </div>
    </details>
  );
}
