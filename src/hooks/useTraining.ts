import { useContext } from "react";
import { TrainingContext } from "@/src/contexts/TrainingContext";

export const useTraining = () => useContext(TrainingContext);