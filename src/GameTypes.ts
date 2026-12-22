import type Graph from "graphology";
import type { GameEditor } from "./Editor/EditorTypes";
import type { EntityType, RecipeType } from "./entities/EntitiesTypes";

export type GameType = {
  entities: Map<string, EntityType>;
  selected: EntityType|null;
  status: GameStatus;
  offset: { x: number; y: number };
  editor: GameEditor;
  sources: string[];
  stocks: string[];
  consumers: string[];
  transports: string[];
  splitters: string[];
  mergers: string[];
  exchangers: string[];
  time: number;
  data: string;
  recipe: RecipeType;
};

export type TutorialType = {
  title:string;
  steps: {
    cardImage: string;
    cardTitle: string;
    cardDescription: string;
  }[];
};

export type GamePhaseType = {
  phase: number;
  initialGame: Record<string, EntityType>;
  currentGame: GameType;
  tutorial?: TutorialType;
  winCondition: WinConditionType;
};

export type WinConditionType = WinConditionEqual | WinConditionGreater | WinConditionLess | WinConditionConnectionBetween;

type WinConditionEqual = {
  type: "equal";
  entityId: string;
  value: number;
};

type WinConditionGreater = {
  type: "greater";
  entityId: string;
  value: number;
};

type WinConditionLess = {
  type: "less";
  entityId: string;
  value: number;
};

type WinConditionConnectionBetween = {
  type: "connectionBetween";
  sourceId: string;
  targetId: string;
};

export type PhaseSectionType = {
  title: string;
  description: string;
  id: number;
};

export type PhaseIdentifierType = {
  sectionId: number;
  phaseId: number;
};

export type PhasesMenuType = {
  phases: Record<number, GamePhaseType[]>;
  sections: PhaseSectionType[];
};

export type LinkType = {
  source: string;
  target: string;
};


export type NodeType = {
  id: string;
  name: string;
  val: number;
};

export type GraphType = Graph;

export type GameStatus = "waiting" | "stock" | "source" | "consumer" | "transport" | "splitter" | "merger" | "exchanger" |"select entity" | "delete" | "recipe";
