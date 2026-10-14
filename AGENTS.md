<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Application architecture
- Keep the replaceable brand and language configuration in a single browser-safe module so content and metadata stay consistent.
- Use explicit TanStack leaf routes delegating to shared domain screens; every shareable page owns unique head metadata.
- Keep the initial experience in an in-memory React demo provider with per-child records; no persistence or real AI is implied before Cloud is connected.
- Model learning as stages, subjects, skills and goals with related activities, assessments and resources; keep child records separate and relationally shaped.
- Evaluate recommendation application through a pure approval guard and scope every mutation to the selected child to protect parent control and child isolation.
- Calculate actual age centrally from DOB; keep per-child exploration bands separate so browsing never mutates learner records.
- Keep printable content and preferences structured and shared by SVG preview/PDF/print and native editable Word elements; specialized tracing and illustrations remain separate graphics to avoid flattening documents.
- Keep material drafts, explicit copy/update decisions and immutable assessment attempts child-scoped in the demo provider; this prevents silent overwrites and supports future persistence.
- Keep topic/skill options in a shared age-, domain-, language- and material-mode catalogue independent of printable inventory; selection coverage must not depend on how many worksheets are seeded.
