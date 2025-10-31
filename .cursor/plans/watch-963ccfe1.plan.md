<!-- 963ccfe1-6883-441c-ba4b-d9423e3be061 c0b60d38-1933-4714-a215-b7e40d4724bf -->
# Watch‑Together: Socket.IO Integration Plan

## Scope

- Two participants (1:1 chat) can watch a YouTube video in sync.
- Anyone can control play/pause/seek and change video. 
- Rooms are created from `ChatDetails` invite. 
- Backend handles realtime authority, validation, and broadcast; app is a thin client.

## Backend Requirements (give to backend dev)

- **Auth**
  - Socket auth via JWT on `connection` (query/header). Reject unauthenticated.
- **Namespace/Rooms**
  - Namespace: `/watch-together`.
  - Room id: use chatId: `room-{chatId}`; limit participants=2; enforce invitee membership.
- **Events** (names, directions, ack, payloads)
  - Client→Server `wt:join` (ack)
    - `{ roomId: string, videoId?: string }`
    - Ack: `{ ok: boolean, state?: SyncState, error?: string }`
  - Client→Server `wt:control` (broadcast to room, no echo back to sender or do echo flag)
    - `{ roomId, action: 'play'|'pause'|'seek'|'change', atMs?: number, videoId?: string, ts: number }`
    - Server validates membership; stamps `serverTs` to mitigate clock skew; rebroadcasts as `wt:state`.
  - Server→Client `wt:state`
    - `{ videoId: string, isPlaying: boolean, atMs: number, serverTs: number, actorUserId: string }`
  - Server→Client `wt:room-info`
    - `{ participants: Array<{userId,name,avatar}>, roomId }`
  - Client→Server `wt:leave` (ack) `{ roomId }`
  - Server→Client `wt:ended` when a user leaves or video ends `{ reason: 'left'|'kicked'|'ended' }`
- **Initial Sync**
  - On join, server returns the authoritative `SyncState`:
    - `SyncState = { videoId: string, isPlaying: boolean, atMs: number, serverTs: number }`
- **Validation/Rules**
  - Only the two chat participants can join a room.
  - If both leave, room state can be discarded. If one remains, keep alive for N minutes.
- **Persistence**
  - In-memory state is fine; optional Redis for HA. 
- **Rate limiting**
  - Throttle `wt:control` to e.g. ≤10/sec per user; coalesce rapid seeks.
- **Reconnection**
  - Support reconnection with `wt:join` returning latest `SyncState`.
- **Moderation**
  - Optional server-enforced blocklist: deny join if users unmatched/blocked.

## Frontend Changes

- **Player implementation**
  - Continue using `react-native-webview` but load a lightweight HTML using YouTube IFrame API + `window.ReactNativeWebView.postMessage` bridge, or use `react-native-youtube-iframe`. We will use WebView + IFrame API for full control and consistency.
- **Socket client**
  - Add `socket.io-client` and connect to `/watch-together` with JWT auth.
  - Join room with `chatId` from `ChatDetails` invite.
- **Invite flow** (from `src/AppScreens/ChatDetails/index.tsx`)
  - Add "Watch together" CTA: calls REST `POST /watch/create` → returns `{ roomId, videoId? }` or just open a room by `chatId`.
  - Navigate to `YouTubeWebView` with params `{ chatId, initialVideoId? }`.
  - Optionally send a chat message with a "Join watch" action that navigates the invitee into the same `chatId` room.
- **Sync logic** (in a new `src/AppScreens/Youtube` screen or reuse existing)
  - On mount: connect socket, `wt:join` with `roomId = room-{chatId}`.
  - Apply `wt:state` updates to the player: 
    - `change`: load new video
    - `play/pause`: control playback
    - `seek`: seek to `atMs`
  - Locally originated controls (button taps or player callbacks) emit `wt:control` with `ts = Date.now()` and current time.
  - Use `serverTs` to offset for latency: `effectiveAtMs = atMs + (now - serverTs)` when applying play state.
  - Debounce seeks; ignore self-echoes if server chooses to echo.
- **UI**
  - Minimal controls overlay: play/pause, seek bar, current time, enter URL (YouTube link) to change video.
  - Handle leave/end states; show toast if partner leaves.

## Data Contracts (payloads)

```json
// wt:join (client → server)
{"roomId":"room-123","videoId":"dQw4w9WgXcQ"}

// wt:state (server → clients)
{"videoId":"dQw4w9WgXcQ","isPlaying":true,"atMs":45231,"serverTs":1730380000000,"actorUserId":"42"}

// wt:control (client → server)
{"roomId":"room-123","action":"seek","atMs":90000,"ts":1730380000500}
```

## WebView Bridge (essential snippets)

- Load an HTML (local asset or inline) that initializes YouTube IFrame Player: `onReady`, `onStateChange`.
- Listen for RN messages to control player; post time updates back when user interacts.
```javascript
// Injected JS basics (inside WebView)
function onPlayerReady() { /* notify RN ready */ }
function onPlayerStateChange(e) {
  if (e.data === YT.PlayerState.PLAYING) {
    window.ReactNativeWebView.postMessage(JSON.stringify({ type:'local', action:'play', atMs: player.getCurrentTime()*1000 }));
  }
  if (e.data === YT.PlayerState.PAUSED) {
    window.ReactNativeWebView.postMessage(JSON.stringify({ type:'local', action:'pause', atMs: player.getCurrentTime()*1000 }));
  }
}
// Handle RN → WebView messages
window.document.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.action==='seek') player.seekTo(msg.atMs/1000, true);
  if (msg.action==='play') player.playVideo();
  if (msg.action==='pause') player.pauseVideo();
  if (msg.action==='change') player.loadVideoById(msg.videoId);
});
```


## Edge Cases

- Late joiner syncs to server state on join.
- If video is ended, server sends `wt:state` with `isPlaying=false, atMs=duration`.
- Network loss: buffer local interactions; on reconnect, re-fetch `SyncState` and snap to it.
- If both users emit conflicting actions quickly, server sequence wins; clients apply the latest `serverTs`.

## Testing Plan

- Simulate 200–400ms latency; verify drift ≤ 250ms after seeks/plays.
- Kill app and reconnect; verify state restored.
- Rapid scrubbing; verify throttling and final settle position matches server.

### To-dos

- [ ] Finalize Socket.IO namespace, room model, event payloads and policy
- [ ] Implement server handlers: join, control, broadcast, validation, rate limits
- [ ] Add invite CTA in ChatDetails; navigate to YouTube with chatId
- [ ] Add socket.io-client; connect/auth; join room by chatId
- [ ] Implement WebView + IFrame API bridge and RN handlers
- [ ] Apply server state with latency compensation; debounce local emits
- [ ] Add play/pause/seek and URL input to change video
- [ ] Handle leave/end states; cleanup socket on unmount
- [ ] Test latency, reconnection, conflict, and edge cases