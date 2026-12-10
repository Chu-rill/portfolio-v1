---
title: Supporting the Monolith
description: Why a well-structured monolith is often the smartest architecture choice, and how to build one that’s easy to split later if you ever need to.
date: 2025-03-14
tags: [backend, system design]
cover: /images/mono.jpeg
coverSize: 480x270
coverAlt: Illustration: one large monolithic block on the left, an arrow, and many small microservice blocks on the right.
draft: false
---

In a world that’s racing toward microservices, it’s easy to overlook the simplicity of a well-structured monolith: one codebase, one deployable unit, fewer moving parts.

I’ve seen what happens when a team splits things up too soon and chases microservices before the monolith ever worked properly. Ironically, the outcome is _less_ velocity, along with more complexity, more latency and more overhead.

A monolith isn’t outdated. It’s underappreciated.

## What a monolith gives you

When it’s done right, a monolith gives you:

- **Cohesive domain logic.** Related code lives together. You can follow a feature from the controller to the database without jumping across five repos.
- **Easier debugging.** One process, one log stream, one stack trace. No guessing which service dropped the request.
- **Faster local development.** Clone, install, run. You don’t need a dozen containers and a service mesh just to test a login form.
- **Simpler deployments.** One build, one pipeline, one thing to roll back if something goes wrong.
- **Real transactions.** Updating an order and its payment can happen in a single database transaction, instead of coordinating across services and hoping nothing fails halfway.
- **Less architectural regret.** It’s much easier to split a clean monolith later than to merge a messy set of services back together.

## What microservices actually cost

Microservices aren’t free. Every service boundary you add brings new problems with it:

- **Network calls instead of function calls.** What used to take nanoseconds now takes milliseconds, and it can time out or fail.
- **Distributed data.** Each service owns its own data, so a simple join becomes an API call, an event, or a copy of the data that can get out of sync.
- **Operational overhead.** More pipelines, more monitoring, more configuration, more things to keep secure and up to date.
- **Harder debugging.** You need distributed tracing just to answer "where did this request fail?"
- **Coordination costs.** Changing one feature can mean updating and deploying several services in the right order.

These costs make sense when you have the problems microservices solve. Without those problems, you’re paying the price for nothing.

## The trap: a distributed monolith

The worst outcome isn’t a monolith or microservices. It’s a **distributed monolith**: services that are split up on paper but so tightly coupled that they all have to be changed and deployed together.

You get all the complexity of microservices with none of the independence. This usually happens when a system is split before anyone really understands where the natural boundaries are.

## Build a _modular_ monolith

"Monolith" doesn’t have to mean "big ball of mud." The goal is one deployable app with clear internal boundaries, often called a **modular monolith**.

In practice, that means:

- **Organize by domain, not by layer.** Group code into `users`, `orders`, `payments`, rather than one giant `controllers/` folder and one giant `services/` folder.
- **Keep module boundaries strict.** Modules talk to each other through a small public interface, not by reaching into each other’s internals or tables.
- **Own your data per module.** Even with one database, treat each module’s tables as its own.

Frameworks like NestJS already push you toward this with modules:

```
src/
├── users/
│   ├── users.module.ts
│   ├── users.controller.ts
│   └── users.service.ts      ← only exports what other modules need
├── orders/
│   ├── orders.module.ts
│   ├── orders.controller.ts
│   └── orders.service.ts     ← calls UsersService, never the users table directly
└── payments/
    └── ...
```

If you keep boundaries like this, then splitting `payments` into its own service later is mostly about moving code, not untangling it.

## You’re in good company

Plenty of serious companies have leaned into monoliths on purpose. Shopify has talked publicly about running a large modular monolith, Stack Overflow is well known for running on a monolith with a surprisingly small number of servers, and Amazon’s Prime Video team wrote about moving part of its system _from_ microservices back to a monolith and cutting costs significantly.

The point isn’t that microservices are bad. It’s that architecture should follow real needs, not trends.

## When it might actually be time to split

Microservices shine at scale. Signals that you might genuinely need them:

- One part of the system has very different scaling needs from the rest (for example, video processing vs. a settings page).
- Multiple teams keep stepping on each other in the same codebase and deploys are becoming a bottleneck.
- One component needs a different technology, language or runtime.
- A failure in one area keeps taking down unrelated parts of the app.

If none of those are true yet, a solid monolith is a superpower.

## Build for now

Build what works for now, not what you think you’ll need later. Scaling problems are good problems. They mean you’re winning. Cross that bridge when you actually reach it, and if you’ve kept your modules clean, the bridge will be a lot shorter.

Stay calm, stay focused, and let your architecture reflect your current reality, not your fantasy future.
