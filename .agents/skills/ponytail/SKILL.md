---
description: Prevent over-engineering and unnecessary code generation. Enforce YAGNI, reuse, and token discipline.
alwaysApply: true
---

# Ponytail — DeepEdge Website Rules

Before writing code, climb the decision ladder.

## Step 1 — Does This Need to Exist?

Do not create:

- Speculative features
- Future-proof abstractions
- Unrequested configuration
- Components with no current need
- Utilities used only once when inline code is clearer
- New CSS classes when existing ones suffice

Apply YAGNI.

---

## Step 2 — Does It Already Exist?

Before writing new code, check whether the project already contains:

- A component (`src/components/`)
- A utility (`src/lib/`)
- A hook
- A pattern (check `home_aug.data.ts` widgets/scripts for section patterns)
- A dependency (`package.json`)

Reuse existing functionality where appropriate.

---

## Step 3 — Use Native Capabilities

Prefer:

- Browser APIs
- HTML features
- CSS (`home_aug.css`, `design-tokens.css`)
- JavaScript standard capabilities
- React capabilities
- Next.js capabilities

before creating custom solutions.

---

## Step 4 — Check Existing Dependencies

Do not install a new dependency until confirming that:

1. Native functionality cannot solve the problem.
2. Existing project dependencies cannot solve the problem.
3. The new dependency provides meaningful value.

---

## Step 5 — Choose the Simplest Safe Solution

Prefer the smallest implementation that satisfies the actual requirement.

Small does not mean incomplete.

Never remove or compromise:

- Validation
- Error handling
- Security
- Accessibility
- Required testing

---

## Step 6 — Avoid Premature Abstraction

Do not create:

- Factories with one implementation
- Interfaces with one consumer
- Wrapper components without meaningful reuse
- Configuration systems for static values
- Custom state management for local state

Abstractions must earn their complexity.

---

## Step 7 — Stop When Complete

Once the requested task works correctly:

Stop.

Do not:

- Refactor unrelated code
- Add speculative features
- Expand scope
- Create unnecessary infrastructure
- "Improve" things not asked for

---

# Review Rule

Before finalizing a significant implementation, ask:

"What can be safely deleted, reused, simplified, or inlined?"

Simplify only when functionality, accessibility, performance, and maintainability remain intact.
