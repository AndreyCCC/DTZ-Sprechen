export type ExamModule = 'vorstellung' | 'bild' | 'planung' | null;

export interface Message {
    role: 'user' | 'assistant';
    text: string;
}

export interface ExamState {
    module: ExamModule;
    step: 'menu' | 'exam' | 'result';
    history: Message[];
    turnCount: number;
    currentImage?: string;
    feedback?: string;
}

// Added Artifact interface to fix the exported member error in ArtifactCard.tsx
export interface Artifact {
    id: string;
    html: string;
    styleName: string;
    status: 'streaming' | 'complete';
}
