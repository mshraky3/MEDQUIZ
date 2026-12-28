import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Tabs } from 'expo-router';
import type { BottomTabBarProps } from 'expo-router/build/react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp, useCopy, useLang } from '@/i18n';
import studyCopy from '@/i18n/copy/studyCopy.js';
import { Wordmark } from '@/ui/Brand';
import { useLayout } from '@/lib/layout';
import { useColors } from '@/theme';
import { Icon, Row, T } from '@/ui';

const TAB_ICONS: Record<string, string> = {
  index: 'home',
  summaries: 'book-open',
  analysis: 'bar-chart',
  review: 'x-circle',
  more: 'menu',
};

/** Bottom navigation. Laid out by the app (not Android) so it mirrors in Arabic. */
function TabBar({ state, navigation }: BottomTabBarProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const app = useApp();
  const study = useCopy(studyCopy);
  const { isRTL } = useLang();
  const { targetScale, rail } = useLayout();
  const labels: Record<string, string> = {
    index: app.tabs.home,
    summaries: study.title,
    analysis: app.tabs.analysis,
    review: app.tabs.review,
    more: app.tabs.more,
  };
  const onTab = (route: (typeof state.routes)[number], focused: boolean) => {
    const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
    if (!focused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
  };

  // Wide windows (landscape tablets, unfolded foldables): a vertical rail at the reading start
  // edge instead of a bottom bar, so the content gets the full height. TabsLayout puts it there.
  if (rail) {
    return (
      <View
        style={{
          width: 88,
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderLeftWidth: isRTL ? 1 : 0,
          borderRightWidth: isRTL ? 0 : 1,
          paddingTop: Math.max(insets.top, 12) + 4,
          paddingBottom: Math.max(insets.bottom, 12),
          alignItems: 'center',
          gap: 6,
        }}
      >
        <View style={{ marginBottom: 14 }}>
          <Wordmark height={18} />
        </View>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const color = focused ? colors.primaryInk : colors.textLight;
          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={labels[route.name]}
              onPress={() => onTab(route, focused)}
              activeOpacity={0.7}
              style={{ width: 76, alignItems: 'center', gap: 4, paddingVertical: 6, minHeight: 56 }}
            >
              <View
                style={{
                  width: 56,
                  height: 32,
                  borderRadius: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: focused ? colors.infoBg : 'transparent',
                }}
              >
                <Icon name={TAB_ICONS[route.name] || 'circle'} size={22} color={color} strokeWidth={focused ? 2.4 : 2} />
              </View>
              <T weight={focused ? 'bold' : 'medium'} size={11} color={color} align="center" numberOfLines={1}>
                {labels[route.name]}
              </T>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }

  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingBottom: Math.max(insets.bottom, 6),
        paddingTop: 6,
      }}
    >
      {/* On a tablet the five tabs stay a comfortable arm's length apart, centred. */}
      <Row justify="space-around" align="flex-end" style={{ width: '100%', maxWidth: 640, alignSelf: 'center' }}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const color = focused ? colors.primaryInk : colors.textLight;
          const onPress = () => onTab(route, focused);
          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={labels[route.name]}
              onPress={onPress}
              activeOpacity={0.7}
              style={{ flex: 1, alignItems: 'center', gap: 2, paddingVertical: Math.round(4 * targetScale), minHeight: Math.round(48 * targetScale) }}
            >
              <View
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 4,
                  borderRadius: 16,
                  backgroundColor: focused ? colors.infoBg : 'transparent',
                }}
              >
                <Icon name={TAB_ICONS[route.name] || 'circle'} size={22} color={color} strokeWidth={focused ? 2.4 : 2} />
              </View>
              <T weight={focused ? 'bold' : 'medium'} size={11} color={color} align="center" numberOfLines={1}>
                {labels[route.name]}
              </T>
            </TouchableOpacity>
          );
        })}
      </Row>
    </View>
  );
}

export default function TabsLayout() {
  const { rail } = useLayout();
  const { isRTL } = useLang();
  // The rail sits at the reading start edge: left in English, right in Arabic.
  const tabBarPosition = rail ? (isRTL ? 'right' : 'left') : 'bottom';
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false, tabBarPosition }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="summaries" />
      <Tabs.Screen name="analysis" />
      <Tabs.Screen name="review" />
      <Tabs.Screen name="more" />
    </Tabs>
  );
}
