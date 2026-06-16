# Spec — <your feature name>

> **The take-home deliverable.** Fill this in for a *real* feature you actually
> want to build (at work or on a side project), then have your AI tool turn it
> into an implementation plan (Part B of `LAB.md`). You leave the workshop with a
> completed spec **and** plan — the thing AI coding tools most often lack.
>
> Keep it small: one feature / one thin slice. Delete these quote blocks as you go.

**Author:**
**Date:**
**One-line summary:** <what this feature is, in a sentence>

## 1. Goal

> The outcome in 1–3 sentences. What can a user (or the system) do once this ships
> that they can't today? Why does it matter now?

## 2. Non-Goals

> What this feature explicitly does **not** do. This is your scope fence — it's how
> you stop the AI (and yourself) from sprawling. List 3–5.

- Does not …
- Does not …

## 3. Requirements

> The concrete, testable things the feature must do. Prefer "the system must …"
> statements. Number them so your plan and tests can reference them.

1.
2.
3.

## 4. Edge cases

> The tricky inputs and situations that become bugs if you leave them unsaid —
> empty/missing data, the very first or very last item, duplicates, concurrent
> use, network/permission failures, the largest realistic input. For each, say
> the expected behavior. **This is where you stop bugs before they exist.**

- When … → the system should …
- When … → the system should …

## 5. Acceptance criteria

> How you'll *prove* it's done — observable, checkable outcomes (ideally each one
> a test you could write). "Done" = all of these are true. Tie each back to a
> requirement or edge case above.

- [ ]
- [ ]
- [ ]

## 6. Implementation plan

> Leave this blank in Part A. In Part B, hand sections 1–5 to your AI tool **in
> plan mode** and have it produce the plan here — then **review it**: does it cover
> every requirement and edge case? Does it cite where each change goes? Push back
> until it's right. Reviewing this is the heart of spec-driven development.

_(generated + reviewed in plan mode)_

---

> **Prompt to generate the plan (Part B):**
>
> ```text
> Read sections 1–5 of this spec. In plan mode, produce a short implementation
> plan in section 6: the files/components to change, the steps in order, and how
> each requirement and edge case will be satisfied and tested. Don't write code
> yet. Flag anything in the spec that's ambiguous or missing before you plan.
> ```
