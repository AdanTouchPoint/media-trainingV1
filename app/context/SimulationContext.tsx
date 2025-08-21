'use client';

import { CrisisStep, Decision, SimulationState } from '@/app/lib/types';
import { createContext, useContext, useState, ReactNode } from 'react';
import { crisisSteps } from '@/app/lib/crisisData';

interface SimulationContextType {
  state: SimulationState;
  startSimulation: () => void;
  nextStep: () => void;
  previousStep: () => void;
  submitDecisions: (decisions: Decision) => void;
  resetSimulation: () => void;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

const INITIAL_STATE: SimulationState = {
  currentStep: 0,
  timeRemaining: 600, // 10 minutos
  decisions: null,
  score: null,
  started: false,
  isComplete: false,
};

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SimulationState>(INITIAL_STATE);

  const startSimulation = () => {
    setState({
      ...INITIAL_STATE,
      started: true,
    });
  };

  const nextStep = () => {
    setState((prev) => ({
      ...prev,
      currentStep: prev.currentStep + 1,
    }));
  };

  const previousStep = () => {
    if (state.currentStep > 0) {
      setState((prev) => ({
        ...prev,
        currentStep: prev.currentStep - 1,
      }));
    }
  };

  const submitDecisions = (decisions: Decision) => {
    let score = 0;
    
    // Evaluar la acción inmediata (40 puntos)
    switch (decisions.immediateAction) {
      case 'evacuate':
        score += 40; // La mejor decisión dada la amenaza
        break;
      case 'police':
        score += 35; // Buena decisión pero podría ser tarde
        break;
      case 'security':
        score += 20; // Decisión incompleta
        break;
      case 'continue':
        score += 0; // La peor decisión posible
        break;
    }

    // Evaluar la comunicación con el equipo (30 puntos)
    switch (decisions.teamComm) {
      case 'transparent':
        score += 30; // La mejor opción para mantener la confianza
        break;
      case 'partial':
        score += 20; // Aceptable pero podría generar dudas
        break;
      case 'minimal':
        score += 10; // Puede causar ansiedad
        break;
      case 'silence':
        score += 0; // La peor opción, genera pánico
        break;
    }

    // Evaluar el manejo de clientes (30 puntos)
    switch (decisions.clientAction) {
      case 'remote':
        score += 30; // La mejor opción, mantiene operaciones y seguridad
        break;
      case 'postpone':
        score += 25; // Buena opción pero afecta compromisos
        break;
      case 'cancel':
        score += 15; // Afecta relaciones pero prioriza seguridad
        break;
      case 'normal':
        score += 0; // La peor opción, ignora el riesgo
        break;
    }

    // Bonus por tiempo usado (0-10 puntos extra)
    const timeBonus = Math.max(0, 10 - Math.floor(decisions.timeUsed / 60));
    score = Math.min(100, score + timeBonus);

    // Bonus por notas adicionales detalladas
    if (decisions.additionalNotes?.trim().length > 100) {
      score = Math.min(100, score + 5);
    }

    setState((prev) => ({
      ...prev,
      decisions,
      score,
      isComplete: true
    }));
  };

  const resetSimulation = () => {
    setState({
      ...INITIAL_STATE,
      started: false,
    });
  };

  return (
    <SimulationContext.Provider
      value={{
        state,
        startSimulation,
        nextStep,
        previousStep,
        submitDecisions,
        resetSimulation,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (context === undefined) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
}
