// Web preview only: the same player page in an iframe.
import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import type { PlayerCommands } from './Player';
import type { PlayerMessage } from './playerHtml';

export type { PlayerCommands };

export const Player = forwardRef<PlayerCommands, { html: string; height: number; onMessage: (m: PlayerMessage) => void }>(
  function Player({ html, height, onMessage }, ref) {
    const frame = useRef<any>(null);
    const listener = useRef(onMessage);
    listener.current = onMessage;

    useImperativeHandle(ref, () => ({
      jump: (at) => frame.current?.contentWindow?.sqb?.jump(at),
      pause: () => frame.current?.contentWindow?.sqb?.pause(),
      exitFull: () => frame.current?.contentWindow?.sqb?.exitFull(),
      reload: (src) => frame.current?.contentWindow?.sqb?.reload(src),
      fail: () => frame.current?.contentWindow?.sqb?.fail(),
    }));

    useEffect(() => {
      const onPost = (e: MessageEvent) => {
        if (e.source === frame.current?.contentWindow && e.data?.sqbPlayer) listener.current(e.data.sqbPlayer);
      };
      window.addEventListener('message', onPost);
      return () => window.removeEventListener('message', onPost);
    }, []);

    return React.createElement('iframe', {
      ref: frame,
      srcDoc: html,
      title: 'video',
      allowFullScreen: true,
      style: { width: '100%', height, border: 0, background: '#000' },
    });
  }
);
