import { EntityIcons } from "./Icons";
import type { GameStatus } from "../GameTypes";
import { useGame } from "../Provider";
import type {
  EntityConsumerType,
  EntityExchangerType,
  EntityMergerType,
  EntitySourceType,
  EntitySplitterType,
  EntityStockType,
  EntityTransportType,
} from "./EntitiesTypes";
import { SourceSprite } from "../assets/source/SourceSprite";
import { ExchangerSprite } from "../assets/exchanger/ExchangerSprite";
import ConsumerSprite from "../assets/consumer/ConsumerSprite";
import StockSprite from "../assets/stock/StockSprite";
import { TransportSprite } from "../assets/transport/TransportSprite";
import SplitterSprite from "../assets/splitter/SplitterSprite";
import MergerSprite from "../assets/merger/MergerSprite";

const previewEntities = {
  source: {
    id: "preview-source",
    name: "Source preview",
    type: "source",
    goodType: "red",
    max: 1,
    rate: 1,
    cooldown: 0,
    leavingDirection: "right",
    x: 0,
    y: 0,
    goods: [],
  } satisfies EntitySourceType,
  exchanger: {
    id: "preview-exchanger",
    name: "Exchanger preview",
    type: "exchanger",
    recipe: { name: "preview", input: [], output: [] },
    direction: "right",
    source: null,
    target: null,
    x: 0,
    y: 0,
    inputGoods: [],
    outputGoods: [],
    movingGoods: [],
  } satisfies EntityExchangerType,
  consumer: {
    id: "preview-consumer",
    name: "Consumer preview",
    type: "consumer",
    max: 1,
    rate: 1,
    cooldown: 0,
    goods: [],
    entryDirection: "left",
    x: 0,
    y: 0,
  } satisfies EntityConsumerType,
  stock: {
    id: "preview-stock",
    name: "Stock preview",
    type: "stock",
    max: 10,
    closed: false,
    goods: [],
    direction: "down",
    x: 0,
    y: 0,
  } satisfies EntityStockType,
  transport: {
    id: "preview-transport",
    name: "Transport preview",
    type: "transport",
    max: 1,
    rate: 1,
    cooldown: 0,
    source: null,
    target: null,
    x: 0,
    y: 0,
    entryDirection: "left",
    leavingDirection: "right",
    movingGoods: [],
    goods: [],
  } satisfies EntityTransportType,
  splitter: {
    id: "preview-splitter",
    name: "Splitter preview",
    type: "splitter",
    max: 1,
    rate: 1,
    cooldown: 0,
    entryDirection: "left",
    x: 0,
    y: 0,
    source: null,
    targets: [],
    nextTargetIndex: 0,
    movingGoods: [],
    goods: [],
  } satisfies EntitySplitterType,
  merger: {
    id: "preview-merger",
    name: "Merger preview",
    type: "merger",
    max: 1,
    rate: 1,
    cooldown: 0,
    leavingDirection: "right",
    x: 0,
    y: 0,
    target: null,
    sources: [],
    nextSourceIndex: 0,
    movingGoods: [],
    goods: [],
  } satisfies EntityMergerType,
};

export default function EntityPreview({
  status,
  checkEditorInfo,
}: {
  status: GameStatus;
  checkEditorInfo: boolean;
}) {
  const { game } = useGame()!;
  const editor = checkEditorInfo ? game.editor : null;

  switch (status) {
    case "source": {
      const entity =
        editor?.type === "source"
          ? {
              ...previewEntities.source,
              max: editor.max,
              rate: editor.rate,
              leavingDirection: editor.leavingDirection,
              goodType: editor.goodType,
            }
          : previewEntities.source;
      return <SourceSprite entity={entity} />;
    }
    case "exchanger": {
      const entity =
        editor?.type === "exchanger"
          ? {
              ...previewEntities.exchanger,
              direction: editor.direction,
              recipe: game.recipe,
            }
          : previewEntities.exchanger;
      return <ExchangerSprite entity={entity} />;
    }
    case "consumer":
      return <ConsumerSprite />;
    case "stock": {
      const entity =
        editor?.type === "stock"
          ? {
              ...previewEntities.stock,
              max: editor.max,
              direction: editor.direction,
            }
          : previewEntities.stock;
      return <StockSprite entity={entity} />;
    }
    case "transport": {
      const entity =
        editor?.type === "transporter"
          ? {
              ...previewEntities.transport,
              max: editor.max,
              rate: editor.rate,
              entryDirection: editor.entryDirection,
              leavingDirection: editor.leavingDirection,
            }
          : previewEntities.transport;
      return <TransportSprite entity={entity} />;
    }
    case "splitter": {
      const entity =
        editor?.type === "splitter"
          ? {
              ...previewEntities.splitter,
              max: editor.max,
              rate: editor.rate,
              entryDirection: editor.entryDirection,
            }
          : previewEntities.splitter;
      return <SplitterSprite entity={entity} />;
    }
    case "merger": {
      const entity =
        editor?.type === "merger"
          ? {
              ...previewEntities.merger,
              max: editor.max,
              rate: editor.rate,
              leavingDirection: editor.leavingDirection,
            }
          : previewEntities.merger;
      return <MergerSprite entity={entity} />;
    }
    case "recipe":
      return EntityIcons.recipe;
    default:
      return null;
  }
}
