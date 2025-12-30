
export enum Tone {
  FORMAL = 'Formal',
  FRIENDLY = 'Friendly',
  CASUAL = 'Casual',
  PERSUASIVE = 'Persuasive',
  POLITE = 'Polite',
  CONFIDENT = 'Confident'
}

export enum Recipient {
  BOSS = 'Boss/Manager',
  CLIENT = 'Client/Customer',
  COLLEAGUE = 'Colleague/Peer',
  FRIEND = 'Friend/Family',
  TEACHER = 'Professor/Teacher',
  GENERAL = 'General Public'
}

export enum Format {
  EMAIL = 'Email',
  WHATSAPP = 'WhatsApp/IM',
  LINKEDIN = 'LinkedIn Message'
}

export enum Length {
  SHORT = 'Short & Punchy',
  MEDIUM = 'Balanced',
  LONG = 'Detailed'
}

export interface GenerationParams {
  context: string;
  tone: Tone;
  recipient: Recipient;
  format: Format;
  length: Length;
  includeVariations: boolean;
}

export interface GeneratedMessage {
  subject?: string;
  body: string;
  label: string;
}

export interface GenerationResult {
  messages: GeneratedMessage[];
}
