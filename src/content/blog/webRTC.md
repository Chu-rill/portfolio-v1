---
title: How I’ve Been Exploring TURN & STUN Servers in WebRTC
description: What I learned about NAT, STUN, TURN and ICE while building real-time apps with WebRTC.
date: 2025-09-30
tags: [WebRTC, TURN, STUN, Networking, RealTimeApps]
cover: /images/stun.jpeg
coverSize: 480x382
coverAlt: Diagram: Client A and Client B each ask a STUN server for their public address (Who am I? You are x.x.x.x:y); a TURN server between them relays the media when a direct path fails.
draft: false
---

Lately, I’ve been diving deep into WebRTC, trying to really understand what makes real-time communication possible behind the scenes.

If you’ve ever built a chat app, a video call, or a screen-sharing tool, you’ve probably seen the terms **STUN** and **TURN** in a config file. I used to copy-paste them and move on. Then my first "working" video call failed the moment I tested it from a different network, and I realized I didn’t understand the part that actually makes two devices find each other.

This post covers what I learned along the way.

## The real problem: devices don’t have public addresses

WebRTC tries to connect two browsers **directly**, peer to peer, so audio and video don’t have to pass through your server. That sounds simple until you remember how most devices sit on the internet.

Your laptop probably has an address like `192.168.1.24`. That’s a **private** address. It only means something inside your home or campus network. Your router uses **NAT (Network Address Translation)** to share one public IP across every device behind it, rewriting addresses and ports as traffic goes in and out.

So if I send you my private IP and say "connect to me here," it’s useless. You can’t reach `192.168.1.24` from your network. And my laptop doesn’t even know what its own public address is, because only the router sees that.

That’s the problem STUN and TURN exist to solve.

## STUN: "Who am I from the outside?"

**STUN (Session Traversal Utilities for NAT)** is the introduction maker.

A STUN server is a lightweight public server your browser asks one question: _"What IP and port do you see me coming from?"_ The server replies with your public address and port, as seen after your router’s NAT has done its thing.

Now each peer knows how the outside world sees it. They swap that info and try to send packets straight to each other. Because each side’s router has already seen outgoing traffic on that port, it will often let the replies in. This trick is called **UDP hole punching**.

A few things that surprised me about STUN:

- **It’s cheap.** The server only answers that one small question. No media passes through it, which is why free public STUN servers exist. Google runs one at `stun:stun.l.google.com:19302` that a lot of tutorials use.
- **It doesn’t always work.** Some NATs, especially **symmetric NATs** (common on corporate networks and some mobile carriers), give you a different public port for every destination. The address STUN reports back is then useless to your peer, and hole punching fails.

## TURN: the fallback that always works

**TURN (Traversal Using Relays around NAT)** is the plan B.

When a direct connection can’t be made, because of a symmetric NAT, a strict firewall, or a network that blocks UDP completely, both peers connect to a TURN server instead. The TURN server **relays** all the media between them. It’s no longer truly peer to peer, but the call works.

The trade-offs:

- **It costs real bandwidth.** Every byte of audio and video goes through the TURN server, in both directions. That’s why TURN is rarely free at scale, and why you don’t want every call going through it.
- **It adds latency.** Media takes a detour through a third machine.
- **It needs authentication.** An open TURN server is basically free bandwidth for anyone who finds it, so TURN servers need credentials.

Some TURN options I came across:

- **coturn**: the open-source TURN/STUN server most people self-host.
- **Metered’s Open Relay project**: a free TURN service that’s handy for testing and small projects.
- **Cloudflare**: offers a managed TURN service as part of its real-time products.
- Twilio, Xirsys and other providers also offer TURN as a paid service.

## ICE: the part that ties it all together

This was the piece I was missing. You don’t pick STUN _or_ TURN yourself. WebRTC uses a framework called **ICE (Interactive Connectivity Establishment)** to try every option and pick the best one that works.

During setup, each browser gathers **ICE candidates**, possible addresses where it might be reachable:

| Candidate type             | Where it comes from                 | What it means                                                       |
| -------------------------- | ----------------------------------- | ------------------------------------------------------------------- |
| `host`                     | Your device’s own network interface | Works if both peers are on the same local network                   |
| `srflx` (server reflexive) | A STUN server                       | Your public address, used for direct connection across the internet |
| `relay`                    | A TURN server                       | A relayed address, used when nothing direct works                   |

The peers exchange their candidates and run connectivity checks on the pairs. ICE prefers the cheapest working path: local first, then direct over the internet, then relay as the last resort.

## Wait, how do peers exchange this info in the first place?

Another thing I didn’t realize at first: **WebRTC doesn’t include signaling.** Before two peers can connect, they need some other channel to swap their session descriptions (the SDP offer and answer) and their ICE candidates.

That part is up to you. Most people use WebSockets or Socket.IO, but anything works as long as both sides can pass messages. The flow looks roughly like this:

1. Peer A creates an **offer** and sends it to Peer B through your signaling server.
2. Peer B replies with an **answer** the same way.
3. Both sides gather ICE candidates (using STUN/TURN) and send them over as they’re found.
4. ICE tests the candidate pairs and picks a working one.
5. Media starts flowing, either directly or through TURN.

## What the config actually looks like

In the browser, STUN and TURN are just entries in the `iceServers` list:

```js
const peerConnection = new RTCPeerConnection({
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    {
      urls: [
        "turn:turn.example.com:3478?transport=udp",
        "turn:turn.example.com:3478?transport=tcp",
        "turns:turn.example.com:5349",
      ],
      username: "temporary-username",
      credential: "temporary-password",
    },
  ],
});

peerConnection.onicecandidate = (event) => {
  if (event.candidate) {
    // send it to the other peer through your signaling server
    socket.emit("ice-candidate", event.candidate);
  }
};
```

A few lessons hidden in that snippet:

- **Listing TURN over TCP and TLS (`turns:`) matters.** Some networks block UDP entirely. TURN over TLS, especially on port 443, looks like normal HTTPS traffic and gets through most firewalls.
- **Don’t hardcode long-lived TURN credentials in your frontend.** Anyone can open DevTools and grab them. The usual approach is to have your backend generate **short-lived credentials** (coturn supports this with a shared secret) and hand them to the client right before a call.

## How I test whether it’s actually working

The tools that helped me most:

- **`chrome://webrtc-internals`**: shows every peer connection, the candidates gathered, and which pair was selected. If you see the selected candidate is `relay`, the call is going through TURN.
- **The WebRTC "Trickle ICE" sample page**: paste in your STUN/TURN servers and see which candidates come back. If no `relay` candidates show up, your TURN server or credentials are wrong.
- **Forcing relay mode**: setting `iceTransportPolicy: "relay"` on the `RTCPeerConnection` makes WebRTC use TURN only. It’s a quick way to prove your TURN server works before you rely on it in the real world.
- **Testing across different networks**: two tabs on the same laptop will always connect, so that test proves almost nothing. Try your phone on mobile data against your laptop on Wi-Fi.

## In short

- **NAT** hides your device behind a shared public address, which is why peers can’t just connect.
- **STUN** tells each peer its public address so they can try a direct connection. It’s cheap and works most of the time.
- **TURN** relays the media when a direct path fails. It’s reliable but costs bandwidth.
- **ICE** gathers all the options and picks the best one that works.
- **Signaling** is your job. WebRTC needs you to deliver the offers, answers and candidates.

It’s one of those behind-the-scenes layers that makes the internet feel a little more magical, and understanding it turned "why won’t this call connect?" from a mystery into something I can actually debug.

If you’ve deployed or configured TURN/STUN servers, I’d love to hear what setup worked best for you, whether self-hosted coturn or a managed service. I’m always open to learning from others building in this space!
