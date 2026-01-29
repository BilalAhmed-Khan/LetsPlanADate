# Testing Agora RTM (Signaling)

## 1. Test that RTM connects

1. **Log in** to the app (so `currentUserId` is set).
2. **Watch Metro/console** for:
   - `[AgoraRtmCallService] createInstance ok`
   - `[AgoraRtmCallService] loginV2 ok for user: <your-user-id>`
   - `[AgoraRtmCallService] Connection state: CONNECTED`
   - `[AgoraRtmCallService] ✅ Agora RTM signaling is connected and ready`

If you see those, **Agora signaling is working** (login and connection are OK).

If you see errors instead:

- **Invalid token / 2 (LOGIN_FAILURE)**  
  Your project may have App Certificate enabled. Either:
  - Disable it in [Agora Console](https://console.agora.io) → Project → Config, or
  - Generate a proper RTM (Signaling) token server-side and set `AGORA_SIGNALING_TOKEN` in `src/config/agora.ts`.

- **Network / timeout**  
  Check device/simulator internet and firewall.

## 2. Test incoming call (end-to-end)

To actually **receive** an incoming call via Agora RTM, another client must **send** a call invitation. Right now the app only **listens** for invitations; it does not yet **send** them via Agora RTM when you tap “Call” (that still uses socket).

Options:

- **Add caller side**: When starting a call from CallScreen/AudioCallScreen, also send an Agora RTM invitation (`createLocalInvitation` + `sendLocalInvitationV2`) to the callee. Then:
  - Device A: log in as User 1, call User 2.
  - Device B: log in as User 2; you should get the Agora incoming-call notification and see `[AgoraRtmCallService] Incoming call from: <user1-id>` in logs.

- **Quick test from another client**: Use Agora’s [Signaling (RTM) API](https://docs.agora.io/en/signaling/overview/product-overview) from a small script or demo app to send an invitation to your app’s user ID; your app should receive it and show the notification.

## 3. Optional: RTM token

- If **App Certificate is disabled**: You can leave `AGORA_SIGNALING_TOKEN` empty in `src/config/agora.ts`; login uses no token.
- If **App Certificate is enabled**: You must set `AGORA_SIGNALING_TOKEN` to a valid RTM token (generated server-side) for login to succeed.
