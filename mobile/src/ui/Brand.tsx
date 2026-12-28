import React, { useId } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Circle, Defs, G, Path, Pattern, Rect, Text as SvgText } from 'react-native-svg';
import { useColors, radius } from '@/theme';

// The website's components/common/Brand.jsx, as react-native-svg: Inter Black's
// S and B as drawings, with a play button inside the Q.
const S =
  'M343 873Q248 873 177 844Q107 816 68 758Q29 699 28 608H216Q218 641 233 664Q248 687 275 699Q302 710 340 710Q372 710 393 703Q415 695 426 681Q437 667 437 649Q437 632 426 620Q416 607 392 597Q368 587 327 579L254 563Q158 542 102 493Q47 443 47 358Q47 289 84 237Q122 185 188 156Q254 126 341 126Q429 126 493 156Q558 186 593 239Q627 292 628 364H438Q436 328 412 308Q389 289 341 289Q311 289 291 296Q271 303 262 315Q253 328 253 344Q253 361 263 374Q273 387 295 397Q316 406 351 414L410 426Q470 439 513 460Q557 481 584 509Q612 537 625 572Q638 607 638 649Q638 721 602 771Q567 821 501 847Q435 873 343 873Z';
const B =
  'M47 864V136H362Q445 136 502 159Q559 181 587 222Q616 263 616 318Q616 358 599 391Q581 424 550 447Q518 469 476 477V485Q522 486 561 508Q599 530 622 568Q645 606 645 658Q645 717 614 764Q583 811 526 837Q469 864 390 864ZM244 707H337Q386 707 411 688Q437 668 437 632Q437 606 425 589Q413 571 391 562Q370 552 340 552H244ZM244 430H325Q351 430 371 422Q391 414 402 399Q413 383 413 361Q413 328 389 310Q365 292 328 292H244Z';

/** The name. `color` is the letters; the play button stays marker yellow. */
export function Wordmark({ height = 24, color, play }: { height?: number; color?: string; play?: string }) {
  const colors = useColors();
  const ink = color ?? colors.primaryInk;
  // The marker is too pale on a light bar, so the site darkens it there.
  const mark = play ?? '#f5b800';
  // One drawing, 1000 units tall like the letters' own: S, the Q, B.
  const q = 212 * (1000 / 236) * 0.86;
  const width = 666 + q + 668 + 40;
  const scale = (1000 / 236) * 0.86;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel="SQB">
      <Svg width={(height * width) / 1000} height={height} viewBox={`0 0 ${width} 1000`}>
        <Path d={S} fill={ink} />
        <G transform={`translate(686 ${500 - 118 * scale}) scale(${scale})`}>
          <Circle cx={104} cy={112} r={84} fill="none" stroke={ink} strokeWidth={38} />
          <Path d="M84 74v76l62-38z" fill={mark} />
          <Path d="M140 156l50 56" stroke={mark} strokeWidth={34} strokeLinecap="round" />
        </G>
        <G transform={`translate(${706 + q} 0)`}>
          <Path d={B} fill={ink} />
        </G>
      </Svg>
    </View>
  );
}

// The logo's book: question marks on one page, answers on the other.
const NODES: [number, number, number?][] = [
  [330, 118], [420, 84], [392, 176], [330, 232], [430, 252, 1], [368, 310, 1],
  [200, 118, 1], [112, 84], [140, 172, 1], [204, 232, 1], [98, 250, 1], [166, 310, 1],
];
const LINKS = [[0, 1], [0, 2], [2, 3], [2, 4], [3, 5], [4, 5], [1, 2], [6, 7], [6, 8], [8, 9], [8, 10], [9, 11], [10, 11], [7, 8]];

export function BrandBook({ width = 220 }: { width?: number }) {
  return (
    <Svg width={width} height={(width * 440) / 530} viewBox="0 0 530 440">
      <Path d="M265 70C215 30 130 22 40 36v330c90-14 175-6 225 34 50-40 135-48 225-34V36C400 22 315 30 265 70z" fill="rgba(8,20,90,0.45)" stroke="#fff" strokeWidth={10} strokeLinejoin="round" />
      <Path d={LINKS.map(([a, b]) => `M${NODES[a][0]} ${NODES[a][1]}L${NODES[b][0]} ${NODES[b][1]}`).join('')} stroke="#8fa8ff" strokeWidth={4} fill="none" />
      {NODES.map(([x, y, right]) => (
        <G key={`${x}-${y}`}>
          <Circle cx={x} cy={y} r={24} strokeWidth={4} fill={right ? '#16a34a' : '#ffffff'} stroke="#ffffff" />
          {right ? (
            <Path d={`M${x - 9} ${y + 1}l7 8 13-16`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <SvgText x={x} y={y + 11} textAnchor="middle" fontSize={32} fontWeight="bold" fill="#1b3cc9">
              ?
            </SvgText>
          )}
        </G>
      ))}
      <Path d="M300 118c-8-26-70-26-70 14 0 46 72 34 72 86 0 46-66 48-76 16M265 70v36M265 260v140" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" />
    </Svg>
  );
}

/** A cobalt panel with the site's graph-paper lines. Text on it is white / `brandInk`. */
export function BrandSurface({ children, style, pad = 16 }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; pad?: number }) {
  const colors = useColors();
  const id = `grid${useId().replace(/[^a-z0-9]/gi, '')}`;
  return (
    <View style={[{ backgroundColor: colors.brand, borderRadius: radius.xl - 2, overflow: 'hidden', padding: pad }, style]}>
      <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}>
        <Svg width="100%" height="100%">
          <Defs>
            <Pattern id={id} width={28} height={28} patternUnits="userSpaceOnUse">
              <Path d="M28 0H0V28" stroke="rgba(255,255,255,0.075)" strokeWidth={1} fill="none" />
            </Pattern>
          </Defs>
          <Rect x={0} y={0} width="100%" height="100%" fill={`url(#${id})`} />
        </Svg>
      </View>
      {children}
    </View>
  );
}
