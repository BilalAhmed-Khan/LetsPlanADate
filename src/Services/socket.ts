// @ts-ignore - use CJS build path compatible with Metro bundler
import io from 'socket.io-client/dist/socket.io.js';
import type { Socket } from 'socket.io-client';

const SOCKET_URL = 'https://custom-dev.onlinetestingserver.com:9997/';

export const socket: Socket = io(SOCKET_URL, {
  transports: ['websocket'],
  forceNew: true,
  autoConnect: true,
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  timeout: 20000,
});

export default socket;


