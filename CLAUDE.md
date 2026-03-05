# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AT网球 (AT Tennis) - A Vue.js web homepage for promoting the AT Tennis mini-program. The website showcases tennis services including coach booking, court reservation, player matching, tournaments, and youth training.

## Commands

```bash
npm run dev      # Start development server (port 3000)
npm run build    # Build for production
npm run preview # Preview production build
```

## Architecture

This is a simple Vue 3 + Vite project with a single-page structure:

- **src/main.js** - Vue app entry point
- **src/App.vue** - Main component containing all sections (header, banner, services, activities, download, footer)
- **index.html** - HTML entry point
- **vite.config.js** - Vite configuration with Vue plugin

The design uses a flat, minimalist style with primary color `#005335`.

## Key Features

- Fixed navigation header with anchor links
- Banner section with gradient background
- 6-card service grid (找教练, 找场地, 订场, 约球, 赛事, 青训)
- Activity cards section
- Mini-program QR code download section (uses `/image/logo/下载.png`)
- Responsive layout for mobile/tablet/desktop
