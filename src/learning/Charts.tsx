import { useMemo, useState } from "react";
import { areas, find } from "../content/academy";
import {
  accuracy,
  localDay,
  mastery,
  seconds,
  type Profile,
} from "../progress";
import { activityMap, meanTime, period, shift, monday, trend } from "./metrics";

const short = [
  "Accounting",
  "Valuation",
  "Buyouts",
  "M&A",
  "Consulting",
  "Risk",
  "Markets",
];
const stamp = (day: string) =>
  new Date(day + "T12:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
const pc = (value?: number) => (value === undefined ? "—" : value + "%");
export function Tiles({
  items,
}: {
  items: [string, number | string, string][];
}) {
  return (
    <div className="learnTiles">
      {items.map(([name, value, caption]) => (
        <div className="card" key={name}>
          <small>{name}</small>
          <strong>{value}</strong>
          <small>{caption}</small>
        </div>
      ))}
    </div>
  );
}
export function Trend({ p, now }: { p: Profile; now: number }) {
  const [span, setSpan] = useState(7),
    [area, choose] = useState(-1),
    [cursor, move] = useState<number>();
  const minute = Math.floor(now / 60000);
  const { rows, current, previous, delta } = useMemo(() => {
    const log = p.history.filter((a) => area < 0 || find(a.id).area === area);
    return { rows: trend(log, now, span), ...period(log, now, span) };
  }, [minute, p.history, span, area]);
  const ms = meanTime(current);
  const timed = current.filter((a) => a.responseMs !== undefined).length;
  const lastActive = rows.map((r) => r.count > 0).lastIndexOf(true);
  const active = cursor ?? (lastActive < 0 ? span - 1 : lastActive);
  const point = rows[active];
  const x = (i: number) => 44 + (510 * i) / (span - 1);
  const y = (n: number) => 166 - 1.42 * n;
  const latest = rows[span - 1].mastery;
  return (
    <>
      <div className="line">
        <div className="learnRange" aria-label="Summary period">
          {[7, 30].map((n) => (
            <button
              key={n}
              aria-pressed={span === n}
              onClick={() => {
                setSpan(n);
                move(undefined);
              }}
            >
              Last {n} days
            </button>
          ))}
        </div>
        <select
          value={area}
          aria-label="Summary subject"
          onChange={(ev) => {
            choose(+ev.target.value);
            move(undefined);
          }}
        >
          <option value={-1}>All subjects</option>
          {areas.map((a, i) => (
            <option value={i} key={i}>
              {a}
            </option>
          ))}
        </select>
      </div>
      <Tiles
        items={[
          [
            "Questions answered",
            current.length,
            current.filter((a) => a.correct).length + " correct",
          ],
          [
            "Accuracy",
            accuracy(current),
            delta === undefined
              ? "No comparison yet"
              : (delta > 0 ? "+" : "") +
                delta +
                " pp vs previous " +
                span +
                " days",
          ],
          ["Current mastery", pc(latest), "Across assessed topics"],
          [
            "Mean response time",
            ms === undefined ? "—" : seconds(Math.round(ms / 1000) * 1000),
            timed + (timed === 1 ? " timed answer" : " timed answers"),
          ],
        ]}
      />
      <section className="card padded stack learnTrend">
        <div className="line">
          <h2>Learning trends</h2>
          <div className="learnLegend">
            <span>Daily accuracy</span>
            <span>Mastery</span>
          </div>
        </div>
        {rows.some((r) => r.mastery !== undefined) ? (
          <>
            <svg
              viewBox="0 0 580 200"
              role="img"
              aria-label="Accuracy on active dates and estimated mastery at the end of each day"
              onPointerMove={(ev) => {
                const rect = ev.currentTarget.getBoundingClientRect();
                move(
                  Math.min(
                    span - 1,
                    Math.max(
                      0,
                      Math.round(
                        ((((ev.clientX - rect.left) / rect.width) * 580 - 44) /
                          510) *
                          (span - 1),
                      ),
                    ),
                  ),
                );
              }}
            >
              {[0, 25, 50, 75, 100].map((n) => (
                <g key={n}>
                  <line
                    x1={44}
                    x2={554}
                    y1={y(n)}
                    y2={y(n)}
                    stroke="var(--line)"
                  />
                  <text x={34} y={y(n) + 4} textAnchor="end">
                    {n}%
                  </text>
                </g>
              ))}
              {rows.map(
                (row, i) =>
                  (span === 7 || i % 5 === 0 || i === span - 1) && (
                    <text
                      key={i}
                      className={
                        i === span - 1 || i % (span === 7 ? 2 : 10) === 0
                          ? ""
                          : "fineTick"
                      }
                      x={x(i)}
                      y={192}
                      textAnchor="middle"
                    >
                      {stamp(row.day)}
                    </text>
                  ),
              )}
              <line
                x1={x(active)}
                x2={x(active)}
                y1={12}
                y2={171}
                strokeDasharray="4 4"
                stroke="var(--muted)"
              />
              {(["accuracy", "mastery"] as const).map((metric, j) => {
                const values = rows.flatMap((r, i) =>
                  r[metric] === undefined ? [] : [{ i, v: r[metric] }],
                );
                return (
                  <g
                    key={j}
                    stroke={j ? "var(--green)" : "var(--accent)"}
                    fill={j ? "var(--green)" : "var(--accent)"}
                  >
                    <polyline
                      points={values
                        .map(({ i, v }) => x(i) + "," + y(v))
                        .join(" ")}
                      fill="none"
                      strokeWidth="2.6"
                      strokeLinejoin="round"
                    />
                    {values.map(({ i, v }) => (
                      <circle
                        key={i}
                        cx={x(i)}
                        cy={y(v)}
                        r={i === active ? 5 : 3}
                        stroke="var(--surface)"
                      />
                    ))}
                  </g>
                );
              })}
            </svg>
            <input
              type="range"
              min="0"
              max={span - 1}
              value={active}
              onChange={(e) => move(+e.target.value)}
              aria-label="Inspect trend date"
              aria-valuetext={point.day}
            />
            <div className="line" aria-live="polite">
              <strong>
                {stamp(point.day)} · {point.count}{" "}
                {point.count === 1 ? "answer" : "answers"}
              </strong>
              <small>
                Accuracy {pc(point.accuracy)} · Mastery {pc(point.mastery)}
              </small>
            </div>
          </>
        ) : (
          <p>
            Complete a question to start your chart. Use the date slider to
            inspect daily results.
          </p>
        )}
        <small>
          Includes lessons, practice and daily challenges.{" "}
          {previous.length
            ? "Prior period · " +
              previous.length +
              " answers at " +
              accuracy(previous) +
              " accuracy."
            : ""}{" "}
          Mastery includes earlier evidence. Response time covers newly timed
          questions, including breaks before submission.
        </small>
      </section>
    </>
  );
}
export function Calendar({ p, now }: { p: Profile; now: number }) {
  const [selected, select] = useState<string>();
  const counts = activityMap(p),
    date = new Date(now),
    today = localDay(date);
  const start = shift(monday(date), -84);
  const days = Array.from({ length: 91 }, (_, i) => localDay(shift(start, i)));
  const pick = selected ?? today;
  const explain = (d: string) =>
    d +
    " · " +
    (counts.has(d)
      ? counts.get(d)
        ? counts.get(d) + (counts.get(d) === 1 ? " answer" : " answers")
        : "Other study activity"
      : "No recorded activity");
  const shade = (d: string) =>
    !counts.has(d)
      ? 0
      : (counts.get(d) ?? 0) >= 10
        ? 4
        : (counts.get(d) ?? 0) >= 5
          ? 3
          : (counts.get(d) ?? 0) >= 2
            ? 2
            : 1;
  return (
    <section className="card padded stack">
      <div className="line">
        <h2>Study calendar</h2>
        <small>13 weeks</small>
      </div>
      <div className="learnHeat">
        {["M", "T", "W", "T", "F", "S", "S"].map((name, i) => (
          <small key={i}>{name}</small>
        ))}
        {days.map((day, i) =>
          day > today ? (
            <span key={day} />
          ) : (
            <button
              aria-label={explain(day)}
              title={explain(day)}
              key={day}
              data-shade={shade(day)}
              aria-pressed={day === pick}
              tabIndex={day === pick ? 0 : -1}
              onClick={() => select(day)}
              onKeyDown={(e) => {
                const offset = (
                  {
                    ArrowUp: -1,
                    ArrowDown: 1,
                    ArrowLeft: -7,
                    ArrowRight: 7,
                  } as Record<string, number>
                )[e.key];
                if (!offset) return;
                e.preventDefault();
                const dest = days[i + offset];
                if (dest && dest <= today) {
                  select(dest);
                  e.currentTarget.parentElement
                    ?.querySelectorAll("button")
                    [i + offset]?.focus();
                }
              }}
            />
          ),
        )}
      </div>
      <div className="line">
        <small>{stamp(days[0])}</small>
        <div className="inline learnScale">
          <small>Less</small>
          {[0, 1, 2, 3, 4].map((n) => (
            <span data-shade={n} key={n} />
          ))}
          <small>More</small>
        </div>
        <small>{stamp(today)}</small>
      </div>
      <small aria-live="polite">{explain(pick)}</small>
      <small>
        Shading shows activity with 0–1, 2–4, 5–9 or 10+ practice answers. A
        simulation, assessment or credited case can also mark a day active.
      </small>
    </section>
  );
}
export function Radar({
  p,
  now,
  onSelect,
}: {
  p: Profile;
  now: number;
  onSelect: (i: number) => void;
}) {
  const scores = areas
    .map((_, i) => p.history.filter((a) => find(a.id).area === i))
    .map((log) => (log.length ? mastery(log, now) : undefined));
  const xy = (i: number, n: number) => [
    170 + Math.sin((i * 2 * Math.PI) / 7) * n,
    120 - Math.cos((i * 2 * Math.PI) / 7) * n,
  ];
  const shape = (values: number[]) =>
    values.map((n, i) => xy(i, n).join(",")).join(" ");
  return (
    <section className="card padded stack">
      <h2>Subject profile</h2>
      <svg
        className="learnRadar"
        viewBox="0 0 340 234"
        role="img"
        aria-label="Mastery by subject, from zero at the centre to 100% at the edge"
      >
        {[22, 44, 66, 88].map((n) => (
          <polygon
            key={n}
            points={shape(scores.map(() => n))}
            stroke="var(--line)"
            fill="none"
          />
        ))}
        {scores.map((_, i) => {
          const [x, y] = xy(i, 88),
            [tx, ty] = xy(i, 108);
          return (
            <g key={i}>
              <line x1={170} y1={120} x2={x} y2={y} stroke="var(--line)" />
              <text textAnchor="middle" x={tx} y={ty + 4}>
                {short[i]}
              </text>
            </g>
          );
        })}
        {scores.every((v) => v !== undefined) && (
          <polygon
            points={shape(scores.map((v) => v * 0.88))}
            fill="var(--accent)"
            fillOpacity=".14"
            stroke="var(--accent)"
            strokeWidth="2"
          />
        )}
        {scores.map((v, i) => {
          if (v === undefined) return null;
          const [x, y] = xy(i, v * 0.88);
          return (
            <circle key={i} cx={x} cy={y} r={4} fill="var(--accent)">
              <title>
                {areas[i]} · {v}%
              </title>
            </circle>
          );
        })}
      </svg>
      <small>
        Only assessed subjects have points. The outline appears after all seven
        have evidence.
      </small>
      <div className="scoreLinks">
        {scores.map((v, i) => (
          <button key={i} className="line" onClick={() => onSelect(i)}>
            <span>{short[i]}</span>
            <strong>{pc(v)}</strong>
          </button>
        ))}
      </div>
    </section>
  );
}
