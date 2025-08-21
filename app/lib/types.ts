export type MessageType = {
  sender: string;
  message: string;
  sent: boolean;
};

export type CrisisStep =
  | {
      time: string;
      title: string;
      type: 'whatsapp';
      content: WhatsAppContent;
    }
  | {
      time: string;
      title: string;
      type: 'email';
      content: EmailContent;
    }
  | {
      time: string;
      title: string;
      type: 'mixed';
      content: MixedContent;
    }
  | {
      time: string;
      title: string;
      type: 'explosion';
      content: ExplosionContent;
    }
  | {
      time: string;
      title: string;
      type: 'instructions';
      content: InstructionsContent;
    };

export type WhatsAppContent = {
  messages: MessageType[];
};

export type EmailContent = {
  from: string;
  to: string;
  subject: string;
  body: string;
};

export type Threat = {
  recipient: string;
  message: string;
  number: string;
};

export type MixedContent = {
  package: string;
  threats: Threat[];
};

export type Tweet = {
  user: string;
  handle: string;
  message: string;
};

export type ExplosionContent = {
  explosion: string;
  tweets: Tweet[];
  whatsapp: MessageType[];
  threat: Threat;
};

export type InstructionsContent = {
  title: string;
  instructions: string[];
  urgency: string;
};

export type Decision = {
  immediateAction: 'evacuate' | 'police' | 'security' | 'continue';
  teamComm: 'transparent' | 'partial' | 'minimal' | 'silence';
  clientAction: 'cancel' | 'postpone' | 'remote' | 'normal';
  additionalNotes: string;
  timeUsed: number;
};

export type SimulationState = {
  currentStep: number;
  timeRemaining: number;
  decisions: Decision | null;
  score: number | null;
  started: boolean;
  isComplete: boolean;
};
