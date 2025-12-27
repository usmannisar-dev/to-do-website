import React, { useState } from "react";
import { Box, Button, Grid, Modal, Typography } from "@mui/material";
import { keyframes } from "@emotion/react";

/* ================= ANIMATIONS ================= */

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.08); }
  100% { transform: scale(1); }
`;

const pop = keyframes`
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: scale(1); }
`;

/* ================= SQUARE ================= */

function Square({ value, onClick }) {
  return (
    <Button
      onClick={onClick}
      sx={{
        width: "100%",
        aspectRatio: "1 / 1",
        fontSize: { xs: "1.8rem", sm: "2.2rem" },
        fontWeight: 800,
        borderRadius: "18px",
        color: "#fff",
        background:
          value === "X"
            ? "linear-gradient(135deg,#ff416c,#ff4b2b)"
            : value === "O"
            ? "linear-gradient(135deg,#2193b0,#6dd5ed)"
            : "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.2)",
        backdropFilter: "blur(10px)",
        transition: "all 0.3s ease",
        "&:hover": {
          animation: value ? "none" : `${pulse} 1s infinite`,
          background: value === null ? "rgba(255,255,255,0.15)" : undefined,
        },
      }}
    >
      {value}
    </Button>
  );
}

/* ================= BOARD ================= */

function Board({ squares, xIsNext, onPlay }) {
  const winner = calculateWinner(squares);
  const status = winner
    ? `Winner: ${winner}`
    : `Next Player: ${xIsNext ? "X" : "O"}`;

  function handleClick(i) {
    if (squares[i] || winner) return;
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    onPlay(nextSquares);
  }

  return (
    <>
      <Typography
        sx={{
          mb: 2,
          textAlign: "center",
          fontSize: { xs: "1rem", sm: "1.2rem" },
          fontWeight: 600,
          color: "#fff",
          animation: `${fadeIn} 0.6s`,
        }}
      >
        {status}
      </Typography>

      <Grid container spacing={2}>
        {squares.map((value, i) => (
          <Grid item xs={4} key={i}>
            <Square value={value} onClick={() => handleClick(i)} />
          </Grid>
        ))}
      </Grid>
    </>
  );
}

/* ================= MAIN GAME ================= */

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [step, setStep] = useState(0);

  const currentSquares = history[step];
  const winner = calculateWinner(currentSquares);
  const xIsNext = step % 2 === 0;

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, step + 1), nextSquares];
    setHistory(nextHistory);
    setStep(nextHistory.length - 1);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setStep(0);
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#141E30,#243B55)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      {/* ===== TOP HEADER ===== */}
      <Box
        sx={{
          textAlign: "center",
          mb: 3,
          animation: `${slideDown} 0.8s`,
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "2.2rem", sm: "2.8rem" },
            fontWeight: 900,
            letterSpacing: "1.2px",
            color: "#fff",
            textAlign: "center",
            background: "linear-gradient(135deg, #ffffff, #cfd9df)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Tic Tac Toe
        </Typography>

        <Typography
          sx={{
            mt: 1,
            fontSize: "0.95rem",
            color: "rgba(255,255,255,0.78)",
            maxWidth: 360,
            mx: "auto",
            textAlign: "center",
            lineHeight: 1.7,
          }}
        >
          A refined, interactive game experience crafted with precision, smooth
          animations, and a clean modern interface.
        </Typography>

        <Box
          sx={{
            mt: 1.5,
            display: "inline-block",
            px: 6,
            py: 2,
            borderRadius: "999px",
            fontSize: "0.8rem",
            fontWeight: 700,
            letterSpacing: "0.5px",
            color: "#fff",
            background: "linear-gradient(135deg,#ff416c,#ff4b2b)",
            boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
          }}
        >
          🧠 Clean Logic &nbsp;•&nbsp; ⚡ Smooth UX &nbsp;•&nbsp; ✨ Modern UI
        </Box>
      </Box>

      {/* ===== GAME CARD ===== */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 380,
          p: 3,
          borderRadius: "26px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.2)",
          animation: `${fadeIn} 0.8s`,
        }}
      >
        <Board squares={currentSquares} xIsNext={xIsNext} onPlay={handlePlay} />
      </Box>

      {/* ===== WINNER MODAL ===== */}
      <Modal open={!!winner} onClose={resetGame}>
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
          }}
        >
          <Box
            sx={{
              p: 4,
              borderRadius: "26px",
              background: "linear-gradient(135deg,#ffffff,#f3f3f3)",
              textAlign: "center",
              animation: `${pop} 0.4s`,
              minWidth: 280,
            }}
          >
            <Typography variant="h4" fontWeight={700}>
              🎉 Winner 🎉
            </Typography>

            <Typography
              variant="h2"
              sx={{
                my: 2,
                fontWeight: 900,
                color: winner === "X" ? "#ff416c" : "#2193b0",
              }}
            >
              {winner}
            </Typography>

            <Button
              onClick={resetGame}
              variant="contained"
              sx={{
                px: 4,
                borderRadius: "999px",
                background: "linear-gradient(135deg,#667eea,#764ba2)",
              }}
            >
              Play Again
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
}

/* ================= WINNER LOGIC ================= */

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
