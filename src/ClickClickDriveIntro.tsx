import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

// ─── Colour palette ────────────────────────────────────────────────────────────
const DARK_BG = "#0d0d0d";
const PHONE_SHADOW = "0 40px 120px rgba(0,0,0,0.8)";

// ─── Helpers ───────────────────────────────────────────────────────────────────
function fadeIn(
  frame: number,
  fps: number,
  startSec: number,
  durationSec: number
) {
  return interpolate(
    frame,
    [startSec * fps, (startSec + durationSec) * fps],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
}

function slideUp(
  frame: number,
  fps: number,
  delaySec: number,
  config = { damping: 18, stiffness: 160 }
) {
  return spring({ frame, fps, delay: delaySec * fps, config });
}

// ─── App Icon ──────────────────────────────────────────────────────────────────
const AppIcon: React.FC<{ size: number }> = ({ size }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.22,
      background: "linear-gradient(135deg, #ff6b7a 0%, #e03060 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 4px 16px rgba(224,48,96,0.45)",
      flexShrink: 0,
    }}
  >
    {/* Infinity-like road icon */}
    <svg width={size * 0.58} height={size * 0.35} viewBox="0 0 58 35" fill="none">
      <path
        d="M29 17.5C29 17.5 19 4 10 4C3 4 0 10 0 17.5C0 25 3 31 10 31C19 31 29 17.5 29 17.5Z"
        fill="none"
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M29 17.5C29 17.5 39 4 48 4C55 4 58 10 58 17.5C58 25 55 31 48 31C39 31 29 17.5 29 17.5Z"
        fill="none"
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

// ─── Menu Card ─────────────────────────────────────────────────────────────────
const MenuCard: React.FC<{
  title: string;
  subtitle: string;
  bg: string;
  icon: React.ReactNode;
  progress: number; // 0→1
}> = ({ title, subtitle, bg, icon, progress }) => {
  const translateY = interpolate(progress, [0, 1], [60, 0]);
  const opacity = interpolate(progress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        background: bg,
        borderRadius: 22,
        padding: "28px 28px",
        marginBottom: 18,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div>
        <div
          style={{
            fontWeight: 800,
            fontSize: 28,
            color: "#1a1a2e",
            marginBottom: 4,
            fontFamily: "sans-serif",
          }}
        >
          {title}
        </div>
        <div
          style={{ fontSize: 18, color: "#555", fontFamily: "sans-serif" }}
        >
          {subtitle}
        </div>
      </div>
      <div style={{ fontSize: 56 }}>{icon}</div>
    </div>
  );
};

// ─── Nav Bar Icon ──────────────────────────────────────────────────────────────
const NavIcon: React.FC<{ active?: boolean }> = ({ active }) => (
  <div
    style={{
      width: 40,
      height: 40,
      borderRadius: "50%",
      background: active ? "#e03060" : "transparent",
      border: active ? "none" : "2.5px solid #ccc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        width: 16,
        height: 16,
        background: active ? "white" : "#bbb",
        borderRadius: 3,
      }}
    />
  </div>
);

// ─── Main Composition ──────────────────────────────────────────────────────────
export const ClickClickDriveIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Background fade ──
  const bgOpacity = fadeIn(frame, fps, 0, 0.4);

  // ── Phone entrance (scale + fade from 0.5s) ──
  const phoneEntrance = spring({
    frame,
    fps,
    delay: 0.3 * fps,
    config: { damping: 22, stiffness: 120 },
  });
  const phoneScale = interpolate(phoneEntrance, [0, 1], [0.85, 1]);
  const phoneOpacity = interpolate(phoneEntrance, [0, 0.6], [0, 1], {
    extrapolateRight: "clamp",
  });
  const phoneY = interpolate(phoneEntrance, [0, 1], [80, 0]);

  // ── Status bar + logo ──
  const headerOpacity = fadeIn(frame, fps, 0.8, 0.4);

  // ── Progress bar section ──
  const progressBarOpacity = fadeIn(frame, fps, 1.0, 0.35);

  // ── Buttons ──
  const buttonsOpacity = fadeIn(frame, fps, 1.15, 0.35);

  // ── Cards staggered ──
  const card1 = slideUp(frame, fps, 1.3);
  const card2 = slideUp(frame, fps, 1.55);
  const card3 = slideUp(frame, fps, 1.8);
  const card4 = slideUp(frame, fps, 2.05);

  // ── Bottom nav ──
  const navOpacity = fadeIn(frame, fps, 2.4, 0.4);

  // ── Subtle float on the whole phone at the end ──
  const floatY = interpolate(
    frame,
    [2.8 * fps, 5 * fps],
    [0, -8],
    {
      easing: Easing.inOut(Easing.sin),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        background: DARK_BG,
        opacity: bgOpacity,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Glow behind phone */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(224,48,96,0.18) 0%, transparent 70%)",
          opacity: phoneOpacity,
        }}
      />

      {/* Phone chassis */}
      <div
        style={{
          width: 390,
          height: 780,
          borderRadius: 52,
          background: "#1c1c1e",
          border: "3px solid #3a3a3c",
          boxShadow: PHONE_SHADOW,
          position: "relative",
          overflow: "hidden",
          transform: `scale(${phoneScale}) translateY(${phoneY + floatY}px)`,
          opacity: phoneOpacity,
        }}
      >
        {/* Side buttons (purely decorative) */}
        <div
          style={{
            position: "absolute",
            right: -5,
            top: 140,
            width: 5,
            height: 60,
            background: "#2a2a2c",
            borderRadius: "0 3px 3px 0",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -5,
            top: 120,
            width: 5,
            height: 44,
            background: "#2a2a2c",
            borderRadius: "3px 0 0 3px",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -5,
            top: 180,
            width: 5,
            height: 44,
            background: "#2a2a2c",
            borderRadius: "3px 0 0 3px",
          }}
        />

        {/* Screen bezel */}
        <div
          style={{
            position: "absolute",
            inset: 8,
            borderRadius: 44,
            background: "#f2f2f7",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* ── Status bar ── */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 22px 4px",
              flexShrink: 0,
              opacity: headerOpacity,
            }}
          >
            <span
              style={{
                fontWeight: 700,
                fontSize: 15,
                color: "#1a1a2e",
                fontFamily: "sans-serif",
              }}
            >
              9:41
            </span>
            {/* Notch */}
            <div
              style={{
                width: 100,
                height: 20,
                background: "#1c1c1e",
                borderRadius: 10,
                position: "absolute",
                left: "50%",
                top: 8,
                transform: "translateX(-50%)",
              }}
            />
            <span
              style={{
                fontSize: 13,
                color: "#1a1a2e",
                fontFamily: "sans-serif",
              }}
            >
              ▪▪▪ LTE ▮
            </span>
          </div>

          {/* ── Scrollable content ── */}
          <div
            style={{
              flex: 1,
              overflowY: "hidden",
              padding: "8px 18px 0",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* ── Logo row ── */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 16,
                opacity: headerOpacity,
              }}
            >
              <AppIcon size={52} />
              <div style={{ display: "flex", alignItems: "baseline", gap: 0 }}>
                <span
                  style={{
                    fontWeight: 900,
                    fontSize: 30,
                    color: "#1a1a2e",
                    fontFamily: "sans-serif",
                    letterSpacing: -0.5,
                  }}
                >
                  ClickClick
                </span>
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: 30,
                    color: "#e03060",
                    fontFamily: "Georgia, serif",
                    fontStyle: "italic",
                  }}
                >
                  Drive
                </span>
              </div>
            </div>

            {/* ── Progress row ── */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
                opacity: progressBarOpacity,
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: 8 }}
              >
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#1a1a2e",
                    fontFamily: "sans-serif",
                  }}
                >
                  0 %
                </span>
                <span style={{ fontSize: 22 }}>🚗</span>
              </div>
              <span style={{ fontSize: 26 }}>🏆</span>
            </div>

            {/* ── Action buttons ── */}
            <div
              style={{
                display: "flex",
                gap: 12,
                marginBottom: 20,
                opacity: buttonsOpacity,
              }}
            >
              <div
                style={{
                  flex: 1,
                  background: "white",
                  borderRadius: 14,
                  padding: "14px 0",
                  textAlign: "center",
                  fontWeight: 600,
                  fontSize: 16,
                  color: "#1a1a2e",
                  fontFamily: "sans-serif",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                }}
              >
                Support
              </div>
              <div
                style={{
                  flex: 1.4,
                  background: "white",
                  borderRadius: 14,
                  padding: "14px 0",
                  textAlign: "center",
                  fontWeight: 600,
                  fontSize: 16,
                  color: "#1a1a2e",
                  fontFamily: "sans-serif",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                <span style={{ fontSize: 18 }}>⊞</span> QR-Code
              </div>
            </div>

            {/* ── Menu cards ── */}
            <MenuCard
              title="Themen"
              subtitle="Schritt für Schritt"
              bg="#fce4ec"
              icon="🚦"
              progress={card1}
            />
            <MenuCard
              title="Fragenliste"
              subtitle="Suchen, filtern, antworten"
              bg="#e3f2fd"
              icon="📋"
              progress={card2}
            />
            <MenuCard
              title="Training"
              subtitle="Durch Fragen üben"
              bg="#e8f5e9"
              icon="⚠️"
              progress={card3}
            />
            <MenuCard
              title="Prüfung"
              subtitle="Offizielle Prüfungssimulation"
              bg="#ede7f6"
              icon="📝"
              progress={card4}
            />
          </div>

          {/* ── Bottom nav bar ── */}
          <div
            style={{
              background: "white",
              padding: "14px 18px 20px",
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              borderTop: "1px solid rgba(0,0,0,0.08)",
              flexShrink: 0,
              opacity: navOpacity,
            }}
          >
            <NavIcon active />
            <NavIcon />
            <NavIcon />
            <NavIcon />
            <NavIcon />
          </div>
        </div>
      </div>

      {/* Bottom label */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          textAlign: "center",
          opacity: interpolate(frame, [3.5 * fps, 4.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            color: "rgba(255,255,255,0.55)",
            fontSize: 22,
            letterSpacing: 3,
            fontFamily: "sans-serif",
            textTransform: "uppercase",
          }}
        >
          Führerschein leicht gemacht
        </div>
      </div>
    </AbsoluteFill>
  );
};
