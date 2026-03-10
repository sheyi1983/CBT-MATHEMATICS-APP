import { useState } from "react";
import Registration from "@/components/Registration";
import Instructions from "@/components/Instructions";
import ExamPage from "@/components/ExamPage";
import ResultsPage from "@/components/ResultsPage";

type Stage = "register" | "instructions" | "exam" | "results";

const Index = () => {
  const [stage, setStage] = useState<Stage>("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleRegister = (n: string, e: string) => {
    setName(n);
    setEmail(e);
    setStage("instructions");
  };

  const handleSubmit = (ans: Record<number, string>) => {
    setAnswers(ans);
    setStage("results");
  };

  const handleRestart = () => {
    setAnswers({});
    setStage("instructions");
  };

  switch (stage) {
    case "register":
      return <Registration onRegister={handleRegister} />;
    case "instructions":
      return <Instructions name={name} onStart={() => setStage("exam")} />;
    case "exam":
      return <ExamPage onSubmit={handleSubmit} />;
    case "results":
      return <ResultsPage answers={answers} name={name} onRestart={handleRestart} />;
  }
};

export default Index;
