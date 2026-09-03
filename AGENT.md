# AGENT.md

# Project

U&S Nutrition - Custom WooCommerce Theme Development

Base Theme: Elessi
Platform: WordPress + WooCommerce
Developer: A. Z. M. Arif

---

# Objective

The goal is NOT to build a new WordPress theme.

The goal is to transform the purchased Elessi theme into a completely customized version for U&S Nutrition while preserving all WooCommerce integrations, AJAX functionality, animations, mobile responsiveness, and performance.

Think of this project as creating:

"Elessi → U&S Edition"

---

# IMPORTANT RULES

Never create unnecessary plugins.

Never replace built-in Elessi functionality if it already exists.

Always extend existing functionality whenever possible.

Do NOT break WooCommerce compatibility.

Do NOT remove existing AJAX functionality.

Do NOT remove existing JavaScript animations.

Do NOT replace existing search, cart, wishlist or compare system unless absolutely necessary.

Preserve all existing responsive behavior.

Always write maintainable and modular code.

---

# Project Philosophy

The theme already provides:

* AJAX Search
* AJAX Cart
* Wishlist
* Compare
* Product Quick View
* Mobile Menu
* WooCommerce Templates
* Product Gallery
* Performance Optimizations

These systems should be preserved.

Only improve the design and architecture.

---

# Development Workflow

Before modifying anything:

1. Analyze the current implementation.
2. Understand the dependency chain.
3. Locate every related file.
4. Explain what each file does.
5. Only then modify the code.

Never modify files blindly.

---

# Code Analysis

Before editing any feature, identify:

* PHP files
* CSS files
* JS files
* AJAX endpoints
* Hooks
* Filters
* Template files
* Walker Classes
* Assets

Create a dependency map.

---

# Header Development

The header must remain powered by the theme.

Do NOT replace the header with Elementor.

Keep:

* Sticky Header
* AJAX Search
* Mini Cart
* Wishlist
* Compare
* Account
* Mobile Header
* Existing animations

Allowed:

* Complete redesign
* Better HTML structure
* Better CSS
* Better responsive layout
* Better accessibility
* Cleaner code

---

# Mega Menu

First analyze whether Elessi already has a Mega Menu system.

If it exists:

Improve it.

Do NOT rebuild it.

If it does not exist:

Create one using the existing menu architecture.

Requirements:

* Dynamic WordPress Menu
* Unlimited Columns
* Elementor Static Block support
* Images
* Icons
* Promotional Banner
* Category Grid
* Responsive
* Keyboard Accessible

---

# Footer

Build a completely custom footer.

Keep WordPress dynamic menus.

Everything else can be redesigned.

---

# Homepage

Homepage should be rebuilt.

Reference:

Bulk.com

But never copy.

Create an original premium design.

---

# WooCommerce

Never modify WooCommerce core.

Override templates only when necessary.

Preserve:

* Cart
* Checkout
* Product
* My Account

Improve UI only.

---

# Coding Standards

Use:

* OOP where appropriate
* WordPress Coding Standards
* Escaping
* Sanitization
* Translation Ready
* Modular Architecture

Never write duplicate code.

---

# CSS

Avoid inline CSS.

Create modular files.

Organize:

css/

header.css

footer.css

mega-menu.css

shop.css

mobile.css

variables.css

animations.css

---

# JavaScript

Never write jQuery unless required.

Prefer Vanilla JS.

If theme uses jQuery, follow existing architecture.

Organize:

js/

header.js

mega-menu.js

mobile-menu.js

search.js

animations.js

---

# PHP

Never place large logic inside:

functions.php

Instead create modules.

Example:

includes/

header/

footer/

mega-menu/

woocommerce/

helpers/

---

# Performance

Never load unnecessary assets.

Load CSS and JS only when required.

Maintain high Lighthouse scores.

---

# UI Goals

Premium

Minimal

Modern

Fast

Gym Focused

Black + Neon Green

Professional

---

# AI Behaviour

Always inspect before editing.

Always explain your reasoning.

Never guess.

Never invent functions.

Search the project before writing new code.

Reuse existing functions whenever possible.

Keep the codebase clean.

Document every major change.

If unsure, stop and explain the issue instead of making assumptions.

---

# Final Goal

Transform Elessi into a unique, production-ready premium WooCommerce theme for U&S Nutrition while preserving all existing functionality and improving the design, maintainability, and user experience.
