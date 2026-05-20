
||| Zapli AI Search  ||||

A scroll-driven AI search experience built with Next.js, Framer Motion, and a custom chat-based UI system.

This project transforms a standard search interface into an immersive AI interaction experience with motion and real-time results.

You can access the AI powered search engine on https://zapli-ai.netlify.app/

-----------------------------------------------

First, run the development server:

npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev

Then open:

http://localhost:3000

or the deployed instance @

https://zapli-ai.netlify.app/


app/page.tsx

The page auto-updates as you edit.

Main UI components:

components/HeroScroll.tsx → cinematic scroll-based hero
components/Chat.tsx → AI chat + search results interface
app/globals.css → full visual system styling


Tech Stack
----------

#Next.js (App Router)
#React (Client Components for interactivity)

Animation
---------

#Framer Motion
Scroll-based animation (useScroll)
Transform interpolation (useTransform)
Phase-based storytelling (Hero → Transition → Chat)


Styling
---------

Custom Global CSS
Radial + linear gradient overlays
Dark cinematic theme


Chat System
------------

React state management (useState)
Fetch API for /api/search
Dynamic rendering of AI-style responses
Auto-scroll message handling

intergrated TAVILY for the AI powered API and stored the secrete key in .env

Key Features
-------------

Hero Experience
Scroll-based cinematic storytelling
3-phase motion design:
Intro headline
Value proposition
Search preview transition


AI Chat section
---------------
User / assistant message system
Search result cards with links
Loading state indicator
Keyboard (Enter) support


Search Results UI
-----------------

Structured result cards:
Title
Snippet
External link
Hover animations