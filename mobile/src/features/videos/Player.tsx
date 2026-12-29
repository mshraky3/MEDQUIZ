import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { SITE_URL } from '@/config';
import { embed, type PlayerMessage } from './playerHtml';

export type PlayerCommands = { jump: (at: number) => void; pause: () => void; exitFull: () => void; reload: (src: string) => void; fail: () => void };

export const Player = forwardRef<PlayerCommands, { html: string; height: number; onMessage: (m: PlayerMessage) => void }>(
  function Player({ html, height, onMessage }, ref) {
    const web = useRef<WebView>(null);
    useImperativeHandle(ref, () => {
      const run = (call: string) => web.current?.injectJavaScript(`window.sqb && window.sqb.${call}; true;`);
      return { jump: (at) => run(`jump(${Number(at) || 0})`), pause: () => run('pause()'), exitFull: () => run('exitFull()'), reload: (src) => run(`reload(${embed(src)})`), fail: () => run('fail()') };
    }, []);

    return (
      <View style={{ height, backgroundColor: '#000' }}>
        <WebView
          ref={web}
          source={{ html, baseUrl: SITE_URL }}
          originWhitelist={['*']}
          style={{ backgroundColor: '#000' }}
          allowsFullscreenVideo
          allowsInlineMediaPlayback
          // A chapter tap is a tap in the app, not in the page: let it start the video.
          mediaPlaybackRequiresUserAction={false}
          javaScriptEnabled
          scrollEnabled={false}
          overScrollMode="never"
          setSupportMultipleWindows={false}
          // Nothing in the page navigates: refuse anything but the page itself.
          onShouldStartLoadWithRequest={(r) => r.url === 'about:blank' || r.url.replace(/\/$/, '') === SITE_URL.replace(/\/$/, '') || r.url.startsWith('data:')}
          onMessage={(e) => {
            try {
              onMessage(JSON.parse(e.nativeEvent.data) as PlayerMessage);
            } catch {
              /* not ours */
            }
          }}
        />
      </View>
    );
  }
);
