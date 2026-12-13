import { Component } from "react";

export class Ninth extends Component {
  state = {
    frogIndex: Math.floor(Math.random() * 9),
    score: 0,
    message: "",
  };
  tap = (index, e) => {
    const isWin = index === this.state.frogIndex;
    if (isWin) {
      e.target.textContent = "🐸";
    }else{
        e.target.textContent = "❌"
    }
    setTimeout(() => {
      e.target.textContent = "❔";
    }, 1000);
    this.setState((prev) => ({
      frogIndex: Math.floor(Math.random() * 9),
      score: isWin ? prev.score + 1 : prev.score,
      message: isWin
        ? "Congrats! You found the frog!"
        : "Sorry, better luck next time",
    }));
  };
  render() {
    const cells = Array.from({ length: 9 });
    const { frogIndex, score, message } = this.state;
    return (
      <>
        <h2>points: {score}</h2>
        <h2>{message}</h2>
        <div>
          {cells.map((_, index) => (
            <button
              onClick={(e) => this.tap(index, e)}
              key={index}
              style={{ width: 90, height: 90 }}
            >
              ❔
            </button>
          ))}
        </div>
      </>
    );
  }
}