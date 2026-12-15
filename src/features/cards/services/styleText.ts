import type { CSSProperties } from 'react';
import {
  blockImagePositionOptions,
  type StyleOption,
} from '@/features/cards/constants/cardEditorOptions';

const placementClasses = new Set([
  'self-start',
  'self-center',
  'self-end',
  'self-stretch',
]);

const horizontalPlacementClasses = new Set([
  'mr-auto',
  'mx-auto',
  'ml-auto',
]);

const imagePositionTokenPattern =
  /^dixie-image-position-(x|y)-(\d{1,3})$/;

const legacyImagePositionCoordinates: Record<
  string,
  { x: number; y: number }
> = {
  'block-image-position-top-left': { x: 1, y: 1 },
  'block-image-position-top': { x: 50, y: 1 },
  'block-image-position-top-right': { x: 100, y: 1 },
  'block-image-position-left': { x: 1, y: 50 },
  'block-image-position-center': { x: 50, y: 50 },
  'block-image-position-right': { x: 100, y: 50 },
  'block-image-position-bottom-left': { x: 1, y: 100 },
  'block-image-position-bottom': { x: 50, y: 100 },
  'block-image-position-bottom-right': { x: 100, y: 100 },
};

export type HexColorTarget = 'bg' | 'text' | 'border' | 'ring';

const hexColorTokenPrefix: Record<HexColorTarget, string> = {
  bg: 'bg',
  text: 'text',
  border: 'border',
  ring: 'ring',
};

const hexColorTokenPattern = {
  bg: /^bg-\[(#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?)\]$/,
  text: /^text-\[(#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?)\]$/,
  border: /^border-\[(#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?)\]$/,
  ring: /^ring-\[(#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?)\]$/,
} satisfies Record<HexColorTarget, RegExp>;

export function isValidHexColor(color: string) {
  return /^#[0-9a-fA-F]{6}$/.test(color) || /^#[0-9a-fA-F]{3}$/.test(color);
}

export function normalizeStyleText(styleText?: string | null) {
  return styleText?.trim().split(/\s+/).filter(Boolean).join(' ') ?? '';
}

function getTokens(styleText?: string | null) {
  const normalized = normalizeStyleText(styleText);

  return normalized ? normalized.split(' ') : [];
}

function removeTokens(sourceTokens: string[], tokensToRemove: string[]) {
  const removeSet = new Set(tokensToRemove);

  return sourceTokens.filter((token) => !removeSet.has(token));
}

export function styleTextIncludes(styleText: string | null | undefined, option: StyleOption) {
  const tokens = new Set(getTokens(styleText));

  return getTokens(option.styleText).every((token) => tokens.has(token));
}

export function toggleStyleOption(
  styleText: string | null | undefined,
  option: StyleOption,
  options: StyleOption[],
) {
  const currentTokens = getTokens(styleText);
  const selected = styleTextIncludes(styleText, option);
  const groupTokens = options
    .filter((candidate) => candidate.group === option.group)
    .flatMap((candidate) => getTokens(candidate.styleText));
  const nextTokens = removeTokens(currentTokens, groupTokens);

  if (!selected) {
    nextTokens.push(...getTokens(option.styleText));
  }

  return normalizeStyleText(nextTokens.join(' '));
}

export function clearStyleOptionGroup(
  styleText: string | null | undefined,
  group: string,
  options: StyleOption[],
) {
  const groupTokens = options
    .filter((option) => option.group === group)
    .flatMap((option) => getTokens(option.styleText));

  return normalizeStyleText(
    removeTokens(getTokens(styleText), groupTokens).join(' '),
  );
}

export function replaceStyleOption(
  styleText: string | null | undefined,
  option: StyleOption,
  options: StyleOption[],
) {
  const clearedStyleText = clearStyleOptionGroup(
    styleText,
    option.group,
    options,
  );

  return normalizeStyleText(`${clearedStyleText} ${option.styleText}`);
}

function getSafeImagePosition(value: number) {
  return Number.isFinite(value)
    ? Math.min(Math.max(Math.round(value), 1), 100)
    : 50;
}

export function getImageObjectPosition(
  styleText: string | null | undefined,
) {
  const tokens = getTokens(styleText);
  const legacyOption = blockImagePositionOptions.find((option) =>
    styleTextIncludes(styleText, option),
  );
  const legacyPosition = legacyOption
    ? legacyImagePositionCoordinates[legacyOption.id]
    : undefined;
  const position = {
    x: legacyPosition?.x ?? 50,
    y: legacyPosition?.y ?? 50,
  };

  for (const token of tokens) {
    const match = token.match(imagePositionTokenPattern);

    if (!match?.[1] || !match[2]) {
      continue;
    }

    position[match[1] as 'x' | 'y'] = getSafeImagePosition(
      Number(match[2]),
    );
  }

  return position;
}

export function upsertImageObjectPosition(
  styleText: string | null | undefined,
  position: { x: number; y: number },
) {
  const legacyTokens = blockImagePositionOptions.flatMap((option) =>
    getTokens(option.styleText),
  );
  const nextTokens = getTokens(styleText).filter(
    (token) =>
      !imagePositionTokenPattern.test(token) &&
      !legacyTokens.includes(token),
  );

  nextTokens.push(
    `dixie-image-position-x-${getSafeImagePosition(position.x)}`,
    `dixie-image-position-y-${getSafeImagePosition(position.y)}`,
  );

  return normalizeStyleText(nextTokens.join(' '));
}

export function getPlacementClassFromStyleText(styleText?: string | null) {
  return getTokens(styleText).find((token) => placementClasses.has(token)) ?? '';
}

export function getHorizontalPlacementClassFromStyleText(styleText?: string | null) {
  return getTokens(styleText).find((token) => horizontalPlacementClasses.has(token)) ?? '';
}

export function getHexColorFromStyleText(
  styleText: string | null | undefined,
  target: HexColorTarget,
) {
  const pattern = hexColorTokenPattern[target];

  for (const token of getTokens(styleText)) {
    const match = token.match(pattern);

    if (match?.[1]) {
      return match[1].toLowerCase();
    }
  }

  return '';
}

export function upsertHexColorStyle(
  styleText: string | null | undefined,
  target: HexColorTarget,
  color: string,
) {
  const normalizedColor = color.trim().toLowerCase();
  const nextTokens = getTokens(styleText).filter(
    (token) => !hexColorTokenPattern[target].test(token),
  );

  if (target === 'ring' && normalizedColor && !nextTokens.includes('ring-1')) {
    nextTokens.push('ring-1');
  }

  if (isValidHexColor(normalizedColor)) {
    nextTokens.push(`${hexColorTokenPrefix[target]}-[${normalizedColor}]`);
  }

  return normalizeStyleText(nextTokens.join(' '));
}

export function getCustomColorStylesFromStyleText(styleText?: string | null) {
  const backgroundColor = getHexColorFromStyleText(styleText, 'bg');
  const color = getHexColorFromStyleText(styleText, 'text');
  const borderColor = getHexColorFromStyleText(styleText, 'border');
  const ringColor = getHexColorFromStyleText(styleText, 'ring');
  const rootStyle: CSSProperties & Record<string, string> = {};
  const textStyle: CSSProperties = {};

  if (backgroundColor) {
    rootStyle.backgroundColor = backgroundColor;
  }

  if (borderColor) {
    rootStyle.borderColor = borderColor;
  }

  if (ringColor) {
    rootStyle['--tw-ring-color'] = ringColor;
  }

  if (color) {
    rootStyle.color = color;
    textStyle.color = color;
  }

  return {
    rootStyle: rootStyle as CSSProperties,
    textStyle,
  };
}
