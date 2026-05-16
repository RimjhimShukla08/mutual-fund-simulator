import { useState } from "react";
import IntroScreen from "./components/IntroScreen";
import PoolingScreen from "./components/PoolingScreen";
import FundManagerScreen from "./components/FundManagerScreen";
import EventScreen from "./components/EventScreen";
import PortfolioScreen from "./components/PortfolioScreen";
import ResultScreen from "./components/ResultScreen";
import ProgressBar from "./components/ProgressBar";

export default function App() {
  const [screen, setScreen] = useState("intro");
  const [money, setMoney] = useState(5000);
  const [manager, setManager] = useState(null);

  const steps = {
    intro: 1,
    pooling: 2,
    manager: 3,
    events: 4,
    portfolio: 5,
    results: 6,
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6 pt-24">

      <ProgressBar currentStep={steps[screen]} />

      {screen === "intro" && (
        <IntroScreen next={() => setScreen("pooling")} />
      )}

      {screen === "pooling" && (
        <PoolingScreen next={() => setScreen("manager")} />
      )}

      {screen === "manager" && (
        <FundManagerScreen
          setManager={setManager}
          next={() => setScreen("events")}
        />
      )}

      {screen === "events" && (
        <EventScreen
          money={money}
          setMoney={setMoney}
          manager={manager}
          next={() => setScreen("portfolio")}
        />
      )}

      {screen === "portfolio" && (
        <PortfolioScreen
          money={money}
          manager={manager}
          next={() => setScreen("results")}
        />
      )}

      {screen === "results" && (
        <ResultScreen
          money={money}
          manager={manager}
        />
      )}
    </div>
  );
}