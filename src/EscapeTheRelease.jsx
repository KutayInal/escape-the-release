import { useState, useEffect } from "react";
import { CheckCircle2, AlertCircle, Terminal, ChevronRight, Zap, RotateCcw, Clock, Trophy } from "lucide-react";

const C = {
  bg: "#0a0e0c", bgPanel: "#11171a", bgRaised: "#1a2226",
  border: "#2a3a32", text: "#d0e0d0", textDim: "#7a8a82", textFaint: "#4a5a52",
  green: "#50fa7b", yellow: "#f1fa8c", red: "#ff5555", cyan: "#8be9fd",
};

const ROOMS_DATA = [
  {
    id: "planning",
    title: "PLANNING ROOM",
    iso: "ISO/IEC/IEEE 29119-3",
    subtitle: "Test Documentation & Processes",
    questions: [
      {
        q: "According to ISO/IEC/IEEE 29119-3, what is the primary purpose of a test plan?",
        options: [
          "To list all discovered bugs",
          "To define the scope, approach, resources, and schedule of testing activities",
          "To generate the source code for tests",
          "To replace the requirements document",
        ],
        a: 1,
      },
      {
        q: "Which of the following does NOT belong in a 29119-3 test plan?",
        options: ["Introduction", "Risks & Contingencies", "Source Code Repository URL", "Test Deliverables"],
        a: 2,
      },
      {
        q: "In ISO/IEC/IEEE 29119-3, the 'Approach' section defines the test strategy. What does it describe?",
        options: [
          "The list of team members",
          "The techniques, coverage criteria, and priorities that guide testing",
          "The project budget breakdown",
          "The deployment architecture",
        ],
        a: 1,
      },
      {
        q: "During testing, a tester discovers that the login button does not respond after three failed attempts. What document should be created to formally record this event for investigation?",
        options: [
          "A test plan update",
          "A test completion report",
          "An incident report",
          "A risk register entry",
        ],
        a: 2,
      },
      {
        q: "Which set of documents does ISO/IEC/IEEE 29119-3 define as required for a formal test process?",
        options: [
          "Test plan, test case specifications, test execution logs, incident reports, test completion report",
          "Test plan and source code only",
          "User manual and deployment guide",
          "Test plan and marketing strategy",
        ],
        a: 0,
      },
    ],
  },
  {
    id: "boundary",
    title: "TECHNIQUE ROOM",
    iso: "ISO/IEC/IEEE 29119-4",
    subtitle: "Boundary Value Analysis",
    questions: [
      {
        q: "Which testing technique tests inputs at the edges of valid partitions?",
        options: ["Decision Table Testing", "Boundary Value Analysis", "State Transition Testing", "Use Case Testing"],
        a: 1,
      },
      {
        q: "For the integer range [3..15], which of the following IS a boundary value?",
        options: ["7", "10", "3", "12"],
        a: 2,
      },
      {
        q: "For the range [3..15], what is the value just below the lower boundary (the off-point)?",
        options: ["1", "2", "3", "4"],
        a: 1,
      },
      {
        q: "A field accepts integers from 18 to 65 (inclusive). Using canonical BVA, what is the COMPLETE boundary value set?",
        options: [
          "{ 18, 65 }",
          "{ 17, 18, 65, 66 }",
          "{ 17, 18, 19, 64, 65, 66 }",
          "{ 18, 19, 64, 65 }",
        ],
        a: 2,
      },
      {
        q: "A function accepts a discount code that must be either 'NEW10', 'SUMMER', or 'VIP'. Why is Boundary Value Analysis NOT the right technique here?",
        options: [
          "Because BVA is too expensive for production systems",
          "Because the input is a discrete set of strings, not an ordered range with edges",
          "Because BVA only applies to floating-point numbers",
          "Because all string values are boundaries by definition",
        ],
        a: 1,
      },
    ],
  },
  {
    id: "state",
    title: "STATE TRANSITION ROOM",
    iso: "ISO/IEC/IEEE 29119-4",
    subtitle: "State Transition Testing",
    questions: [
      {
        q: "Which testing technique uses state diagrams as the basis for test design?",
        options: ["Boundary Value Analysis", "Equivalence Partitioning", "State Transition Testing", "Decision Table Testing"],
        a: 2,
      },
      {
        q: "What does 'all-transitions coverage' mean?",
        options: [
          "Every state is visited at least once",
          "Every transition is exercised at least once",
          "Every input combination is tested",
          "Every error is caught",
        ],
        a: 1,
      },
      {
        q: "A state transition is defined by:",
        options: [
          "A pair of inputs",
          "A source state, an event, and a target state",
          "Just the input event",
          "A list of error codes",
        ],
        a: 1,
      },
      {
        q: "A login feature has states {LoggedOut, LoggedIn, Locked} and five transitions T1–T5. A test suite visits every state but only exercises T1, T2, T3. Which coverage criterion is satisfied?",
        options: [
          "All-states is satisfied; all-transitions is NOT",
          "All-transitions is satisfied; all-states is NOT",
          "Both all-states and all-transitions are satisfied",
          "Neither is satisfied",
        ],
        a: 0,
      },
      {
        q: "In state-transition testing, what is the purpose of also testing INVALID transitions?",
        options: [
          "To increase the test suite size for reporting",
          "To verify the system correctly rejects unexpected events and remains in a safe state",
          "Because 29119-4 requires equal numbers of valid and invalid tests",
          "To find performance bottlenecks",
        ],
        a: 1,
      },
    ],
  },
  {
    id: "trace",
    title: "TRACEABILITY ROOM",
    iso: "ISO/IEC/IEEE 29119-3",
    subtitle: "Requirement Traceability",
    questions: [
      {
        q: "What does traceability ensure in software testing?",
        options: [
          "Every bug has a unique ID",
          "Every requirement is verified by at least one test case",
          "Every test runs in under 1 second",
          "Every developer signs off",
        ],
        a: 1,
      },
      {
        q: "Which 29119 part covers test documentation and traceability?",
        options: ["Part 1", "Part 2", "Part 3", "Part 4"],
        a: 2,
      },
      {
        q: "How many test cases can verify a single requirement?",
        options: ["Exactly one", "Exactly two", "One or more", "Zero — verification is automatic"],
        a: 2,
      },
      {
        q: "A traceability matrix shows: REQ-1 → TC-A, REQ-2 → (none), REQ-3 → TC-B, TC-C. Which problem does this reveal?",
        options: [
          "TC-C is redundant and should be deleted",
          "REQ-2 has no test coverage — a verification gap",
          "REQ-1 needs at least two test cases",
          "There is no problem; the matrix is complete",
        ],
        a: 1,
      },
      {
        q: "Why is BIDIRECTIONAL traceability more valuable than one-way traceability?",
        options: [
          "It doubles the documentation size for compliance",
          "It detects both untested requirements AND tests that verify no requirement",
          "It is required only for safety-critical systems",
          "It removes the need for a test plan",
        ],
        a: 1,
      },
    ],
  },
  {
    id: "release",
    title: "RELEASE GATE",
    iso: "ISO/IEC/IEEE 29119 (Parts 1-5)",
    subtitle: "Final Synthesis + KDT",
    questions: [
      {
        q: "Which part of ISO/IEC/IEEE 29119 covers general concepts and terminology used across the entire standard series?",
        options: ["Part 2", "Part 3", "Part 1", "Part 4"],
        a: 2,
      },
      {
        q: "A team has a test plan and execution report, but 3 requirements have no linked test cases. Should the release be approved?",
        options: [
          "Yes — the test plan exists, which is enough",
          "No — the traceability gaps must be resolved or formally accepted as risks before release",
          "Yes — execution reports take priority over traceability",
          "No — but only if the missing tests are for UI features",
        ],
        a: 1,
      },
      {
        q: "A new feature lets users transfer money (amount 1–10000, account must be ACTIVE, source ≠ target). Which combination of 29119-4 techniques is most appropriate?",
        options: [
          "Only Boundary Value Analysis",
          "Only State Transition Testing",
          "Boundary Value Analysis (for amount) + Decision Table Testing (for rule combinations)",
          "Only Equivalence Partitioning",
        ],
        a: 2,
      },
      {
        q: "According to ISO/IEC/IEEE 29119-5, what is Keyword Driven Testing (KDT)?",
        options: [
          "A technique that randomly generates test cases from keywords in requirements",
          "A test automation approach where test logic is expressed using predefined keywords that represent reusable actions",
          "A method for testing search engine keyword rankings",
          "A manual testing technique requiring no tools",
        ],
        a: 1,
      },
      {
        q: "A team writes the following JSON KDT script. Which option correctly completes the missing 'keyword' to verify the page title?\n\n{ \"steps\": [ { \"keyword\": \"OpenBrowser\", \"parameters\": [\"https://app.com\"] }, { \"keyword\": \"???\", \"parameters\": [\"page_title\", \"Dashboard\"] } ] }",
        options: [
          "ClickElement",
          "EnterText",
          "VerifyText",
          "CloseWindow",
        ],
        a: 2,
      },
    ],
  },
];

function Btn({ children, onClick, disabled, kind = "primary" }) {
  const colors = {
    primary: { bg: C.green, fg: C.bg },
    ghost:   { bg: "transparent", fg: C.text },
  }[kind];
  return (
    <button onClick={onClick} disabled={disabled}
      style={{ background: colors.bg, color: colors.fg,
        border: `1px solid ${colors.bg === "transparent" ? C.border : colors.bg}`,
        padding: "12px 20px", fontFamily: "monospace", fontWeight: 700,
        fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase",
        cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.4 : 1 }}>
      {children}
    </button>
  );
}

function fmtTime(s) {
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function TitleScreen({ onStart }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ maxWidth: 500, textAlign: "center" }}>
        <h1 style={{ fontFamily: "monospace", fontWeight: 900, fontSize: 64, lineHeight: 1, color: C.text, margin: 0 }}>
          ESCAPE<br /><span style={{ color: C.green }}>THE_RELEASE</span>
        </h1>
        <p style={{ fontFamily: "monospace", color: C.textDim, fontSize: 13, marginTop: 20, lineHeight: 1.8 }}>
          Five chambers. One standard.<br />
          <span style={{ color: C.cyan }}>ISO/IEC/IEEE 29119</span> — Software Testing.
        </p>
        <div style={{ marginTop: 40 }}>
          <Btn onClick={onStart}>
            <Zap size={14} style={{ marginRight: 8, verticalAlign: "middle" }} />START
          </Btn>
        </div>
        <div style={{ fontFamily: "monospace", fontSize: 10, color: C.textFaint, marginTop: 20 }}>
          CMPE480 · SPRING 2026
        </div>
      </div>
    </div>
  );
}

function HUD({ score, elapsed, roomIndex, total, onSkip }) {
  return (
    <div style={{ borderBottom: `1px solid ${C.border}`, background: C.bgPanel, padding: "12px 24px",
      display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "monospace" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Terminal size={14} style={{ color: C.green }} />
        <span style={{ color: C.green, fontWeight: 700, fontSize: 13, letterSpacing: "0.1em" }}>ESCAPE_THE_RELEASE</span>
      </div>
      <div style={{ display: "flex", gap: 20, fontSize: 12, alignItems: "center" }}>
        <span style={{ color: C.textDim }}>ROOM <span style={{ color: C.cyan }}>{roomIndex + 1}/{total}</span></span>
        <span style={{ color: C.textDim }}>CORRECT <span style={{ color: C.green, fontWeight: 700 }}>{score}</span></span>
        <span style={{ color: C.textDim }}>
          <Clock size={11} style={{ verticalAlign: "middle", marginRight: 4 }} />{fmtTime(elapsed)}
        </span>
        <button onClick={onSkip} style={{ background: "transparent", border: `1px solid ${C.textFaint}`,
          color: C.textFaint, fontFamily: "monospace", fontSize: 10, padding: "4px 8px",
          cursor: "pointer", letterSpacing: "0.08em" }}>
          DEMO: SKIP TO REPORT
        </button>
      </div>
    </div>
  );
}

function Room({ room, roomIndex, onComplete }) {
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [showResult, setShowResult] = useState(null);

  const q = room.questions[qIdx];
  const total = room.questions.length;

  const submit = () => {
    if (selected === null || showResult) return;
    if (selected === q.a) {
      setCorrect(c => c + 1);
      setShowResult("right");
    } else {
      setShowResult("wrong");
    }
  };

  const next = () => {
    if (qIdx + 1 >= total) {
      onComplete(correct, total);
    } else {
      setQIdx(qIdx + 1);
      setSelected(null);
      setShowResult(null);
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: 32 }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: "monospace", fontSize: 10, color: C.textDim, letterSpacing: "0.15em" }}>
          SECTOR_0{roomIndex + 1}
        </div>
        <h1 style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 22, color: C.text, margin: "4px 0 8px 0" }}>
          {room.title}
        </h1>
        <div style={{ fontFamily: "monospace", fontSize: 11, color: C.cyan }}>
          {room.iso} — {room.subtitle}
        </div>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {room.questions.map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 4,
            background: i < qIdx ? C.green : i === qIdx ? C.yellow : C.border,
          }} />
        ))}
      </div>

      <div style={{ background: C.bgPanel, border: `1px solid ${C.green}`, padding: 16, marginBottom: 16 }}>
        <div style={{ fontFamily: "monospace", fontSize: 10, color: C.green, letterSpacing: "0.15em", marginBottom: 10 }}>
          {room.iso} — QUESTION {qIdx + 1} / {total}
        </div>
        <div style={{ fontFamily: "monospace", fontSize: 14, color: C.text, lineHeight: 1.6, whiteSpace: "pre-line" }}>
          {q.q}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
        {q.options.map((opt, oi) => {
          const on = selected === oi;
          const isAnswer = showResult && oi === q.a;
          const isWrong  = showResult === "wrong" && on && oi !== q.a;
          let bg = C.bgRaised, bd = C.border, col = C.text;
          if (isAnswer)      { bg = `${C.green}25`; bd = C.green; col = C.green; }
          else if (isWrong)  { bg = `${C.red}20`;   bd = C.red;   col = C.red; }
          else if (on)       { bg = `${C.green}15`; bd = C.green; col = C.green; }
          return (
            <button key={oi}
              onClick={() => !showResult && setSelected(oi)}
              disabled={!!showResult}
              style={{ textAlign: "left", padding: "12px 14px",
                background: bg, border: `1px solid ${bd}`, color: col,
                fontFamily: "monospace", fontSize: 13,
                cursor: showResult ? "default" : "pointer" }}>
              <span style={{ fontWeight: 700, marginRight: 10 }}>{String.fromCharCode(65 + oi)}.</span>
              {opt}
            </button>
          );
        })}
      </div>

      {showResult === "right" && (
        <div style={{ marginBottom: 12, padding: "10px 14px", border: `1px solid ${C.green}`,
          color: C.green, fontFamily: "monospace", fontSize: 12, background: `${C.green}10`,
          display: "flex", alignItems: "center", gap: 8 }}>
          <CheckCircle2 size={14} /> Correct.
        </div>
      )}
      {showResult === "wrong" && (
        <div style={{ marginBottom: 12, padding: "10px 14px", border: `1px solid ${C.red}`,
          color: C.red, fontFamily: "monospace", fontSize: 12, background: `${C.red}10`,
          display: "flex", alignItems: "center", gap: 8 }}>
          <AlertCircle size={14} /> Incorrect. Correct answer:
          <span style={{ color: C.green, fontWeight: 700, marginLeft: 4 }}>
            {String.fromCharCode(65 + q.a)}
          </span>
        </div>
      )}

      <div>
        {!showResult ? (
          <Btn onClick={submit} disabled={selected === null}>
            SUBMIT <ChevronRight size={13} style={{ verticalAlign: "middle" }} />
          </Btn>
        ) : (
          <Btn onClick={next}>
            {qIdx + 1 >= total ? "FINISH ROOM" : "NEXT QUESTION"} <ChevronRight size={13} style={{ verticalAlign: "middle" }} />
          </Btn>
        )}
      </div>
    </div>
  );
}

function RoomCleared({ roomIndex, correct, total, isLast, onContinue }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 24 }}>
      <CheckCircle2 size={56} style={{ color: C.green }} />
      <div style={{ fontFamily: "monospace", fontSize: 10, color: C.textDim, letterSpacing: "0.15em" }}>
        SECTOR_0{roomIndex + 1} · CLEARED
      </div>
      <h2 style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 32, color: C.text, margin: 0 }}>ROOM CLEARED</h2>
      <div style={{ background: C.bgPanel, border: `1px solid ${C.green}`, padding: "16px 32px", textAlign: "center" }}>
        <div style={{ fontFamily: "monospace", fontSize: 13, color: C.green }}>
          {correct} / {total} correct
        </div>
      </div>
      <Btn onClick={onContinue}>
        {isLast ? "VIEW FINAL REPORT" : "ENTER NEXT SECTOR"} <ChevronRight size={13} style={{ verticalAlign: "middle" }} />
      </Btn>
    </div>
  );
}

function FinalReport({ results, onRestart }) {
  const totalCorrect = results.reduce((s, r) => s + r.correct, 0);
  const totalQs      = results.reduce((s, r) => s + r.total, 0);
  const pct          = Math.round((totalCorrect / totalQs) * 100);
  const grade =
    pct >= 90 ? { label: "MASTERY",        color: C.green,  approved: true  } :
    pct >= 75 ? { label: "PROFICIENT",     color: C.cyan,   approved: true  } :
    pct >= 55 ? { label: "DEVELOPING",     color: C.yellow, approved: false } :
                { label: "REVIEW NEEDED",  color: C.red,    approved: false };

  return (
    <div style={{ minHeight: "100vh", padding: "48px 24px" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <Trophy size={56} style={{ color: C.green, marginBottom: 16 }} />
        <h2 style={{ fontFamily: "monospace", fontWeight: 900, fontSize: 48, color: C.text, margin: 0 }}>
          RELEASE<br />
          <span style={{ color: grade.approved ? C.green : C.red }}>
            {grade.approved ? "APPROVED" : "NOT APPROVED"}
          </span>
        </h2>

        <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: C.bgPanel, border: `1px solid ${C.green}`, padding: 16 }}>
            <div style={{ fontFamily: "monospace", fontSize: 10, color: C.textDim, letterSpacing: "0.15em" }}>SCORE</div>
            <div style={{ fontFamily: "monospace", fontSize: 28, color: C.green, fontWeight: 700, marginTop: 4 }}>
              {totalCorrect} / {totalQs}
            </div>
            <div style={{ fontFamily: "monospace", fontSize: 11, color: C.textDim, marginTop: 2 }}>{pct}%</div>
          </div>
          <div style={{ background: C.bgPanel, border: `1px solid ${grade.color}`, padding: 16 }}>
            <div style={{ fontFamily: "monospace", fontSize: 10, color: C.textDim, letterSpacing: "0.15em" }}>GRADE</div>
            <div style={{ fontFamily: "monospace", fontSize: 20, color: grade.color, fontWeight: 700, marginTop: 12 }}>
              {grade.label}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 24, background: C.bgPanel, border: `1px solid ${C.border}`, padding: 16 }}>
          <div style={{ fontFamily: "monospace", fontSize: 10, color: C.textDim, letterSpacing: "0.15em", marginBottom: 12 }}>
            PER-ROOM BREAKDOWN
          </div>
          {ROOMS_DATA.map((r, i) => (
            <div key={r.id} style={{ display: "flex", justifyContent: "space-between",
              fontFamily: "monospace", fontSize: 12, padding: "8px 0",
              borderTop: i === 0 ? "none" : `1px solid ${C.border}` }}>
              <span style={{ color: C.text }}>{r.title}</span>
              <span style={{ color: C.green, fontWeight: 700 }}>
                {results[i]?.correct ?? 0} / {results[i]?.total ?? 0}
              </span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32 }}>
          <Btn onClick={onRestart} kind="ghost">
            <RotateCcw size={13} style={{ verticalAlign: "middle", marginRight: 6 }} /> RUN AGAIN
          </Btn>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen]       = useState("title");
  const [roomIndex, setRoomIndex] = useState(0);
  const [results, setResults]     = useState([]);
  const [start, setStart]         = useState(null);
  const [now, setNow]             = useState(Date.now());

  useEffect(() => {
    if (screen !== "room") return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [screen]);

  const elapsed      = start ? Math.floor((now - start) / 1000) : 0;
  const totalCorrect = results.reduce((s, r) => s + r.correct, 0);

  const handleStart = () => {
    setStart(Date.now()); setNow(Date.now());
    setResults([]); setRoomIndex(0); setScreen("room");
  };
  const handleRoomDone = (correct, total) => {
    setResults(r => [...r, { correct, total }]);
    setScreen("cleared");
  };
  const handleContinue = () => {
    if (roomIndex + 1 >= ROOMS_DATA.length) {
      setScreen("report");
    } else {
      setRoomIndex(i => i + 1);
      setScreen("room");
    }
  };
  const handleRestart = () => {
    setStart(null); setResults([]); setRoomIndex(0); setScreen("title");
  };
  const handleSkipToReport = () => {
    const mockResults = ROOMS_DATA.map(r => ({ correct: r.questions.length, total: r.questions.length }));
    setResults(mockResults);
    setScreen("report");
  };

  const lastResult = results[results.length - 1];

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "monospace",
      backgroundImage: "repeating-linear-gradient(0deg,rgba(255,255,255,0.012) 0px,rgba(255,255,255,0.012) 1px,transparent 1px,transparent 3px)" }}>
      {screen === "room" && (
        <HUD score={totalCorrect} elapsed={elapsed} roomIndex={roomIndex} total={ROOMS_DATA.length}
          onSkip={handleSkipToReport} />
      )}
      {screen === "title"   && <TitleScreen onStart={handleStart} />}
      {screen === "room"    && <Room room={ROOMS_DATA[roomIndex]} roomIndex={roomIndex} onComplete={handleRoomDone} />}
      {screen === "cleared" && <RoomCleared
                                  roomIndex={roomIndex}
                                  correct={lastResult?.correct ?? 0}
                                  total={lastResult?.total ?? 0}
                                  isLast={roomIndex + 1 >= ROOMS_DATA.length}
                                  onContinue={handleContinue} />}
      {screen === "report"  && <FinalReport results={results} onRestart={handleRestart} />}
    </div>
  );
}