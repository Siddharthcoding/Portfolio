# SM–08 · Portfolio synthesizer

The [reference study and new page plan](REFERENCES.md) supersede the single-screen version documented below.

## Reset, December 2026

The earlier portfolio made the visitor a spectator. Space imagery explained little about a person who builds interactive tools, and the scroll took too long to reach specific work. Retain the verified evidence, accessible case URLs, résumé and example logic. Replace the navigation, imagery, page composition and motion model wholesale. The original audit and concept comparison follow this new direction for historical context.

Three new starting points considered were an infinite table of paper prototypes, an executable notebook and a programmable musical instrument. Paper makes beautiful covers, but previewing live decisions means leaving the metaphor. A notebook puts the engineering first but asks nontechnical visitors to read code. An instrument combines exploration and direct access. A key is a destination, a note and a new state of one continuous drawing. Even in silence the interaction works. This is the selected design.

### Visual specification

A graphite desk and light-diffusing brushed alloy case with inlaid controls. Orange cable, glowing vermilion signal, black dial and off-white keys. High contrast Manrope display lettering (tight, medium-bold), Plex Mono engraving, simple stroke icons and printed position numbers. Eight equal columns of sculpted keys. Left three quarters of the upper housing are a recessed oscilloscope. Right quarter contains a real rotary selector with detents and transport switches. On phones the display sits above two rows of four pads. Keep hardware readable and allow page scrolling on short displays.

### Interaction and wireframes

- Outside the instrument • [monogram] [project / profile / PDF shortcuts] then [machine] then [socials | interaction hints | sound and motion].
- 01 Intro • [name + profession | draggable three-dimensional synthesizer signal]. Draw the signal from parametric curves, continuously project the points and synthesize audio only by opt-in.
- 02 Work • [project and purpose | changing signal] [previous / record count / next] [case + sample]. The independent case URLs show problem, engineering, evidence, workflow, references and actual screenshots where available.
- 03 Lab • [input → ranked project matches]. Use local retrieval with explicit sample inputs, a no-match state and links back to the work.
- 04 Skills • [discipline / tools / applied example]. Move directly from a technology to the build that uses it.
- 05 About • [identity / career stops / references]. See the full record and credentials without paging through every milestone.
- 06 Activity • [verified ratings / dated public contributions]. Inspect an individual date and find the source.
- 07 Résumé • [highlights | view and download] with a dedicated printable route.
- 08 Contact • [email / copy / socials] and a topic-based email composer.

Navigation is reversible via keys, scroll, arrows, dial, swipe and URL fragments. Deep links and the header serve visitors with a single task. Use an instantaneous key depression, a damped dial turn, a 0.3s glass scan and a continuous 0.65s shape interpolation. Motion preference and a manual switch freeze ambient drawing. No mandatory sound, loader or account. Use native React, Canvas, CSS materials, Pointer Events and Web Audio. Keep Vite prerendering. Build order is instrument, interactive channels, supporting routes, accessibility and responsive verification.

---

## Historical design records

# Signal Atlas

## Current direction · December 2026

This revision supersedes the previous visual and motion specifications below. Preserve the existing evidence, case study routes and direct access to contact and résumé. The old abstract object, three generic verbs and repeated diagrams make it hard to connect the opening to the work. A visitor should be able to change one input and see what each project does.

Considered three ways to introduce the work. An interactive code editor would reward developers but ask everyone else to learn the controls. A magazine with large scroll-linked portraits would establish a strong identity but leave the projects passive. The chosen orbital journey uses one photographic focal point, a radar for direct project selection and hands-on project experiments. Each cover represents a task, from choosing a route to distinguishing a signal from noise.

- Arrival • [identity | chapter links | résumé and motion] above [role, name, short focus, explore and socials | floating astronaut] above [scroll cue | project radar]. On touch, stack the image over copy. Radar opens a keyboard-accessible map of the four projects.
- Work • [selected work] then four scroll-linked scenes with distinct landscapes, a short problem description, example and case link, followed by four compact archive links. Individual case pages retain screenshots and sources.
- Experiments • [project | exit] above [sample inputs] above [derived outcome and reasoning]. Simulate role matching, evidence lookup, adaptive practice and a classifier threshold locally. Mark samples clearly.
- Continue through project search, skill connections, career history, public activity, résumé and a project enquiry. Keep the direct links in the chapter index.
- Visual system • near-black, ice white, cool gray secondary text, signal orange. Manrope for human-scale and oversized titles, IBM Plex Mono for labels. Wide twelve-column composition, fluid 5–7% edges, four columns on mobile, 8px rhythm, circular controls, high-contrast focus outlines.
- Motion • stagger the title into view over 0.9s. Stars and the camera respond to pointer depth. Scroll into the reflected horizon and transition to the landscapes. Pin only the visual scene, keep native vertical scrolling. Activate sections as they enter, stagger radar destinations, animate experiment feedback. Pause offscreen drawing, honor reduced motion and the session pause control. No forced intro.
- Delivery • optimize original illustrations and self-host fonts, wire the journey, build the four examples, integrate the remaining chapters, prerender and test keyboard, small screens and motion preferences.

### Original artwork

Generated with the built-in image generation tool. Production assets are WebP. The landscapes illustrate project themes and are separate from the product screenshots.

**Astronaut artwork and its small crop**

Create one extraordinary ultra-wide cinematic photographic background plate, 16:9 edge to edge, for a creative engineer's personal site. A monumental detailed astronaut, chest and helmet, photographed floating alone suspended in black space. Visor facing left with 3/4 profile, slightly looking up. The astronaut is on the RIGHT: center of helmet at 72% horizontal, 38% vertical. Helmet top at 10% and bottom at 65%, shoulder, chest and backpack gracefully cropped by bottom and right frame, nearly a full half of the frame. LEFT 45% is very quiet totally black negative space with subtle distant tiny stars. Premium IMAX analog sci-fi cinematography, incredible tactile detail, deep chiaroscuro. Weathered ivory EVA suit with complex intricate white textile stitching, rigid metal tubing, floating cables, charcoal machinery, small striking signal orange fabric bands and orange fasteners. Smooth perfectly opaque bulbous mirrored black visor reflecting a gorgeous curved sliver of luminous ultramarine-blue planet and a thin warm sunrise. Absolutely no visible face. A razor of cold white light rakes across the ribs of the helmet while the body dissolves into the abyss. Deep atmospheric subtle cobalt haze and subtle star dust behind astronaut, sharp high-contrast cinematic silhouette. Dramatic direct photographic realism. No flags, no logos, no text, no typography, no graphic overlays, no UI, no border, no frame.

**Mars, glass, trail and dish artwork** (individual quadrants)

Produce an art director's four cinematic photographic film stills on a single contact sheet, landscape 16:9 aspect ratio total. EXACTLY two columns two rows grid, four equal quadrants, edge to edge, perfectly straight center cuts, no gaps, no margins, no text, absolutely no borders. All four shots are astonishingly realistic IMAX movie cinematography, rich and dark with luminous highlights and gorgeous compositions, deep atmospheric depth, restrained fine film grain. TOP LEFT quarter: A small detailed lone white astronaut on an immense ridge of vermilion orange Mars sand dune under a rust and black sky, long shadow. TOP RIGHT quarter: mysterious translucent bright cyan slabs of frosted glass hovering as a stack of 4 thin icy sheets above a rocky blue alien landscape at night, blue edge glow, tactile futuristic sculpture. BOTTOM LEFT quarter: breathtaking aerial cinematic photograph of a winding serpentine golden luminous trail of light running in switchbacks up a majestic dark forest green mountain pass in mist. BOTTOM RIGHT quarter: a gigantic detailed white radio telescope dish receiving signals on the moon, under a gorgeous mauve dusty pink milky way starfield. Center the subjects in their respective quarter. No words, no markings, no diagrams, no logos.

## Earlier direction and original audit

## Motion and art direction revision

The revised opening takes its scale and pacing cues from Danilo De Marco’s layered, poster-led portfolio. Signal Atlas uses an original optical sculpture and an engineering narrative. The visual trip moves from an ink-violet title sequence to a live wireframe, then cuts to an ivory case-study gallery. [Danilo De Marco](https://www.danilodemarco.com/) · [Recorded interaction examples](https://www.landing.love/sites/danilodemarco/)

| Scene | Layout and interaction | Motion |
| --- | --- | --- |
| Opening | Full-bleed optical sculpture, two-line wordmark, a concise description and direct Work and Lab links. Barlow Condensed sets the display headlines and Instrument Serif italic supplies the contrast line. | Masked type entrance, delayed artwork settling, subtle pointer depth and a scale-and-translate exit tied to scroll. |
| How I work | One stage with three selectable disciplines and links to project evidence. The visible model changes as the visitor moves through the sequence. | Native sticky scroll with a continuous canvas morph, a live progress indicator and explicit controls. Short and reduced-motion viewports show a compact selectable stage. |
| Selected work | An ivory gallery gives the project visuals more room. Featured work gets large titles, a changing stage and a case-study link. The rest remains directly accessible. | A sticky art stage on desktop swaps illustrations as the reader crosses a project. Touch and reduced-motion layouts place each visual in the project’s own reading flow. |
| Lab and contact | Technical modules retain the dark canvas. The contact scene uses the accent as a final full-width cut. | Local state changes draw attention to the active result. Reduced motion and the header’s motion toggle keep the information and direct links available. |

The wide artwork and portrait crop for this earlier design came from ImageGen.

> Use case: stylized-concept. Asset: original wide 16:9 photographic hero background for an applied AI engineer’s editorial portfolio. A single extraordinary abstract optical instrument, a massive twisting torus knot assembled from closely spaced thin polished nickel ribbons and deep ultraviolet translucent glass thread; under one hard violet stage light the flowing parallel contours make the math visible. A very restrained chartreuse laser-like hairline crosses through the form. Make it physically believable, extremely crisp and tactile, exquisite high-contrast reflections, subtle 35mm grain, atmospheric dark ink-indigo environment. Large dramatic sculptural silhouette occupies right two-thirds, close crop on the right, left third almost completely dark and empty for HTML typography. No text, logos, numbers, interfaces, people, or extra objects. Art directed like a contemporary material design cover, not a sci-fi scene.

Design and implementation brief for Siddharth Kumar Mishra · 10 December 2026

## Existing portfolio audit

The production `www` URL returns a 301 to the apex, which returned a cached 200. The deployed response contains title, description, favicon, stylesheet, a single module script and an empty React root. The compressed production entry script transferred 107,741 bytes in a direct HTTP request. The local checkout is the source for behavior findings below. Its bundle hash differs from production, so the measurements do not establish source parity. Browser access was unavailable for the production visual and Lighthouse audit. [Production portfolio](https://siddharthcodes.tech/)

| Area | Finding | Design response |
| --- | --- | --- |
| First impression | A generic full-stack description and a typewriter cycle dilute the AI product story. The rotating role is empty initially and visitors must wait to read it. | One stable proposition, name and explicit AI, ML, agents and full-stack focus above the fold. |
| Brand | Initials, monochrome glass panes, generic blur and a floating GitHub avatar provide little distinctive visual vocabulary. | Cartographic contours and chartreuse signal marks become the identity. Use technical graphics where they carry information. |
| Hierarchy | Repeated centered headings, chip groups and evenly weighted cards leave visitors to infer what matters. | Prioritize one named flagship, one runnable experiment and a clear path to the résumé. |
| Typography | A single multiweight Inter import serves every role. Gradient text and frequent gray labels weaken emphasis, and typewriter text competes with the name. | Large editorial display, comfortable body text and restrained mono metadata. Use local faces with system fallbacks. |
| Navigation | Programmatic section scrolling relies on buttons. The mobile overlay has no documented dialog role, Escape, focus containment or focus return. | Real anchors, shareable project routes, a compact responsive header and a native dialog for optional navigation. |
| Story | The sequence reads as biography, thumbnails, technologies and a form. The learning timeline describes skills without showing how they informed later builds. | Move through a proposition, a hands-on decision, shipped work, a workflow experiment, and evidence of growth. |
| Projects | Stack filters emphasize implementation labels. Cards show screenshots, zero defaults and short descriptions, with no readable project routes or tradeoffs. The top repository shortcut is hover-only in its resting visuals. | Editorial index and deep links with problem, workflow, evidence, tradeoff, links and a sample demonstration where grounded. |
| Project media | Five original PNGs total 3,735,844 bytes on disk. Two exceed 1.4 MB each. Project images lack explicit lazy loading in the card component. | Re-encode as WebP, give images dimensions, and load screenshots below the initial viewport or in case studies. |
| Loading | Local App waits 1,800 ms before mounting main content, then fades it in. Several child entrances begin on additional delays. A failed script leaves production HTML without its content. | Pre-render routes, display the hero immediately and attach motion progressively. |
| Animation | A global gradient, fixed texture and geometry, large blurs, infinity loops and hero parallax compete. The source contains a particle renderer, but the current App renders the geometric background instead. | Animate the route or result the visitor changed. Resolve, settle, and stop. |
| Runtime | The CSS font import adds a third-party dependency. Desktop uses a remote avatar. Repeated blurred and fixed surfaces create plausible paint overhead. The repo-fetch hook also lacks cancellation, but it is not required by the featured project grid. | Make the landing path independent of third-party services, keep graphics bounded and lazy-load optional behavior. |
| Responsive | The visual counterpart to the desktop hero is hidden below the large breakpoint. Hover reveals and dense metadata do not translate cleanly to touch. | Keep a compact readable atlas on mobile, stack detail panels and reserve 44px controls. |
| Accessibility | Icon-only menu controls and several icon links lack names. Contact fields rely on placeholders. No skip link or reduced-motion override was found in the checkout. Focus and contrast need browser validation. | Semantic landmarks, labeled controls, visible focus, text equivalents for graphs, live results and a reduced-motion layout. |
| Credibility | No dedicated competitive dashboard, certifications, open-source proof, or AI workflow. The résumé exits to Drive without a summary. | Source-linked record, contributed-work evidence, verified activity snapshots and an HTML résumé preview with a download path. |
| Contact | Standard form plus links. Network submission depends on Formspree, and the current page does not foreground the public email. | Start with a selectable conversation topic and a draftable email. Provide visible direct email and LinkedIn. |
| Search and sharing | Production HTML has no canonical, per-project metadata, structured data, sitemap entry links or social card metadata. | Static HTML per route, descriptive titles and descriptions, social preview, sitemap and Person/WebSite structured data. |

Source inventory adds a product launch, public education and certification entries, and a Python voice assistant. Use these as attributed evidence. Project screenshots in the checkout and project URLs are evidence of the existing portfolio presentation. Treat ratings, downloads, adoption, model accuracy, job dates, authorship of forks and algorithm counts as claims requiring matching sources. [Kampus Ace announcement](https://www.linkedin.com/posts/siddharth-kumar-mishra_kiit-placements-campuslife-activity-7497168737515732992-eFjV) · [Public career profile](https://in.linkedin.com/in/siddharth-kumar-mishra) · [Voice assistant write-up](https://www.linkedin.com/posts/siddharth-kumar-mishra_python-virtualassistant-speechrecognition-activity-7340387347865210880-5tf2) · [GitHub](https://github.com/Siddharthcoding)

## Concept exploration

Complexity is relative for one developer. Low means one interaction pattern. Medium means several bounded interactive components. High means complex state, bespoke art or data. Very high means a custom spatial runtime.

| Concept and theme | Storytelling | Core interactions | Motion | Pros | Cons | Complexity |
| --- | --- | --- | --- | --- | --- | --- |
| **Signal Atlas** · cartography of decisions | A question becomes a trace, a workflow and a shipped artifact. | Select routes through a field; run a trace; inspect linked projects. | Contours resolve, a signal follows a route, and the workspace changes with the selection. | Gives the art a job and puts evidence within one action. | Requires diagram design and concise explanatory writing. | Medium |
| **Workbench** · physical prototyping table | Move from materials through assembly to a finished product. | Slot data, models and UI blocks into a sandbox. | Blocks spring into slots; assembly expands into a cutaway. | Concrete, hands-on view of full-stack thinking. | Drag affordance needs button equivalents and touch care. | High |
| **Decision Theatre** · interactive stage | Replay product decisions as branching scenes with different consequences. | Choose a tradeoff, view the counterfactual and inspect the real decision. | Scene wipes and labeled branch transitions. | Strong narrative stakes; demonstrates judgment. | Requires reliable decision histories and produces multiple story paths. | High |
| **Proof Press** · editorial publication | A launch issue introduces a product, then unfolds its technical reporting. | Annotated figures, source footnotes and article reading modes. | Print registration settles; figure details expand. | High readability and direct linkability. | Interactive identity depends heavily on editorial craft. | Medium |
| **Living Model Card** · research dossier | Move from intended use to evaluation, limits and deployment. | Compare evaluation cases, failures and what changed. | Measured comparison transitions and selection highlights. | Legible to researchers and strong on responsible AI. | Sparse metrics limit initial breadth. | Medium |
| **The Relay** · handoffs between intelligent agents | A visitor request moves through a planner, tool and verifier. | Pause and inspect handoffs or select a failure injection. | Packets travel between stages, pausing on meaningful states. | Makes orchestration tangible. | Risks making full-stack projects feel secondary. | Medium |
| **Reversible Studio** · version history | Scrub from current work back to experiments that informed it. | Version slider, before/after comparison and changelog. | Reversible state interpolations and diff marks. | Communicates iteration and growth. | Needs credible prior artifacts for each project. | High |
| **Inference Observatory** · scientific instrumentation | Detect an input, filter noise and validate a finding. | Change experiment input and read the plot and observed limitation. | Spectrum settles on a chosen sample. | Distinct technical atmosphere and evidence focus. | Instrument density can slow recruiters. | High |
| **Intelligent Library** · linked knowledge shelves | Questions retrieve references and evidence from a curated archive. | Inspect retrieval ranking, follow citations, browse deterministically. | Documents reorder when relevance changes. | Makes grounding directly useful for exploration. | Search must supplement obvious discovery and navigation. | Medium |
| **Systems Cutaway** · exploded machine drawings | Open a product and follow a single request through the stack. | Choose components and view input/output contracts. | Layers pull apart and reconnect along the request path. | Strong engineering proof and memorable imagery. | Bespoke art for each project is expensive. | High |
| **Field Journal** · annotated expedition notebook | Milestones reveal errors, improvements and next questions. | Flip from an observation to its code or experiment. | Ink annotations appear alongside artifacts. | Human tone and excellent mobile reading. | Needs dated notes and high-quality primary material. | Medium |
| **Constraint Arcade** · product tradeoff challenges | Small challenges lead to the related shipped work. | Choose a latency, quality or cost constraint and see its consequence. | Bounded score feedback and animated charts. | Replayable and effective for teaching. | Game framing can distract from ownership evidence. | High |

## Recommendation

Select **Signal Atlas**. The smallest unit of the experience is a decision that the visitor can trace. This links the engineering mindset to a useful interaction, and scales from a short recruiter skim to a detailed technical visit.

| Criterion | Assessment |
| --- | --- |
| Originality | A topographic lab illustration doubles as the visual vocabulary for project architecture, skill relationships and the interactive trace. |
| UX | Work, lab, résumé and contact remain ordinary direct links. The experience works on touch and with a keyboard. |
| Storytelling | The first selected lens changes the interpretation of the field. The lab then shows how signals become a result, and the work index shows where those questions become products. |
| Feasibility | React, static routes, CSS and compact diagrams cover the core interaction. A small local retrieval workflow can run with coherent success, fallback and empty states. |
| Performance | One vector hero, local media, no third-party startup calls or infinite frame loops, and opt-in interactive work. |
| Recruiter appeal | Immediate positioning, one-action résumé, credible source links, projects readable in short and deep modes. |
| Career alignment | NLP classification, agent-style retrieval, product systems and algorithmic practice each have a concrete piece of evidence or an explicitly labeled experiment. |

## Design system

| Token | Specification |
| --- | --- |
| Ink and surfaces | `#10110f` canvas, `#191b16` raised surface, `#22251d` selected surface, `#32352b` decorative rule, `#686d5c` control boundary. |
| Type and accent | `#f1f1e8` heading, `#b6b9ab` copy, `#a2a697` secondary text, `#d6fb56` active signal, `#10110f` on accent. `#ffab90` for warning, paired with a label. |
| Typography | System display sans with strong weight, negative tracking and compact leading. Scale 56–150px for hero, 38–84px for chapter headings, 22–34px for titles. Body 16–19px at 1.55–1.65. System mono at 12–14px for figure labels. |
| Grid | 12 columns at desktop, 8 on tablet and 4 on mobile. Max content width 1400px. Gutters use 20–64px fluid scaling. Long-form prose 64ch max. |
| Spacing | 4px base with 8, 12, 16, 24, 32, 48, 64, 96 and 144px steps. Separate sections with space and a rule. |
| Buttons and links | Solid chartreuse primary, outlined or text secondary, 44px interactive height. Hover adjusts border or background. Focus receives a high-contrast offset ring. |
| Chapter and work rows | Chapter marker, large narrative heading and compact lead. Work uses an oversized flagship with an illustration, then a compact indexed list. |
| Input and disclosure | Visible labels, segmented selectors, clear busy and empty states, native details where the content is optional. Explicit text for errors and retries. |
| Figures | SVG contour field, linked skill diagram and authored project architecture. UI shots appear with captions and evidence links. Differentiate overview diagrams, toy demos and production screenshots in text. |
| Icons | Small single-stroke line icons for named actions, plus dot/crosshair marks for coordinates. Text accompanies external destinations and controls. |
| Visual language | Matte charcoal, warm off-white, chartreuse ink, clipped field borders, fine grid and large editorial type. Tactile paper-like contrast comes from contour lines and negative space. |
| Motion | One gesture changes one meaningful state. Favor transform and opacity, short ease-out curves, calm entry and no long loops. Reduced motion preserves every state and removes interpolation. |

## Information architecture

- `/` Arrival → Selected work → Lab and method → Skill constellation → Field notes → Competitive programming and open source → Résumé → Contact.
- `/work/:slug/` Project proposition → Problem → Workflow diagram → Engineering choice → Evidence and limitations → Related work. At least one static route per published case.
- `/resume/` HTML résumé with direct Drive download and a printer-friendly preview.
- Existing `#projects`, `#about`, `#skills` and `#contact` anchors remain valid.
- Global navigation addresses Work, Lab, About, Résumé and Contact. Optional quick-jump dialog links every chapter. Footer repeats social and contact destinations.
- The competitive panel supports GitHub, LeetCode, Codeforces, CodeChef, AtCoder and HackerRank records with optional profile, rating, solved counts, badges, contest history and dated activity. Show source and age with any published snapshot. Provide public platform destinations for missing handles and a clear empty state for missing figures.

## Visitor journeys

| Visitor | Primary path | Payoff and recovery |
| --- | --- | --- |
| Recruiter, under a minute | Read the proposition, open the flagship or résumé, then contact. | Work and résumé stay in the header. Contact exposes email and LinkedIn directly. |
| Founder, two minutes | Open Kampus Ace, inspect the problem and workflow, return to the portfolio, choose a project topic. | External launch evidence accompanies the project. Drafting a message works with a visible email fallback. |
| Engineer, three minutes | Work index → case architecture → GitHub → skill map → open-source profile. | Deep links and static HTML make cases shareable. Unsupported project metrics are omitted. |
| Researcher, three minutes | Run the lab's matching and fallback cases, inspect cited records and limitations, then read the NLP case. | A visible trace answers how the result was formed. Experiments are labeled. |
| Touch, keyboard or reduced motion | Follow identical labels via tap, Tab, Enter or anchor navigation. | Compact single-column atlas, text-backed diagrams, no timed reveal required to find content. |
| Returning explorer | Browse via quick jump, use direct chapter links, or discover the hidden field note through the atlas/sequential key input. | Discovery is optional. Real credentials and content remain on normal routes. |

## Low-fidelity wireframes

Read each row left to right on desktop. Mobile stacks left to right unless noted. Navigation comes first, with page landmarks and the main heading in reading order.

| Scene | Desktop composition | Touch and alternate states |
| --- | --- | --- |
| Arrival | `[name + chapter nav + résumé] / [eyebrow, headline, bio, CTAs 5 cols] [contour field + atlas controls 7 cols] / [specialty strip]` | Name and résumé stay visible. Text, CTAs, compact contour and labeled selectors in order. |
| Selected work | `[intent + heading] / [Kampus Ace story] [product diagram] / [full-width project index rows]` | One full-width flagship, visuals second, generous project rows. |
| Case detail | `[back] / [title + summary] [figure] / [problem] [ordered workflow] / [tradeoff + evidence] / [related work]` | Single-column with image before architecture. Repository and demo links visible in the intro or evidence section. |
| Lab | `[heading + explanation] / [sample intents + run + stages] [answer + retrieved evidence]` | Presets wrap and all states read sequentially. Button remains in reach after rerun. |
| Skills | `[heading] / [connected domains] [selected cluster, chips, related evidence]` | Domains are explicit tap targets. Selected detail sits below controls. |
| Journey and credentials | `[heading + selected waypoint detail] [waypoint selector] / [credential list with sources]` | Waypoints stack, detail follows and date labels remain attached. |
| Competitive and open source | `[heading + platform selector] / [activity view or empty state] [source + open profile]` | Platform buttons wrap, contribution grid has a horizontal scroller and text summary. |
| Résumé | `[summary + two file actions] [fold-out semantic résumé preview]` | Preview and download are primary fixed-size controls within the section. Standalone résumé prints without nav. |
| Contact | `[large invitation + email] [topic selector + message field + draft link]` | Email is tap/copy accessible before the draft flow. |
| Quick jump and note | `[native modal with full chapter list] / [note revealed in atlas on discovery]` | Escape closes modal and focus returns. The note has a visible affordance as well as the shortcut. |

## Motion specification

| Trigger | Motion and purpose | Reduced motion and failure |
| --- | --- | --- |
| Initial render | Hero already readable. One 600ms line/opacity entrance locates the atlas; no loading overlay. | Static field. |
| Scroll into a chapter | Fine rule travels once as it enters. Chapter geometry and text stay in document flow. Desktop uses a bounded sticky detail panel in the technical content where height allows. | Static rule and regular flow. |
| Fine pointer over atlas | A small translation and marker follow the cursor within the figure. Return in 320ms on exit. | Pointer effect disabled. Touch and keyboard use selectors. |
| Atlas or skill selection | Active route and related evidence become visible together, local 260ms opacity/transform settlement. | Immediate swap. |
| Lab run | Three staged highlights over roughly 0.65s total and a settled result. The semantics announce the completed result. A new run clears queued timers. | Immediate result with the same steps listed. |
| Work hover or focus | Border and figure transition 180ms to expose the action without shifting surrounding content. | Instant state. |
| Case navigation | Real route and native scroll. Optional accent entrance on destination. | Instant route and content. |
| Journey, platform, contact topic | Active state and local panel update, 180–260ms. | Immediate with stable focus. |
| Resume disclosure and modal | Disclosure changes layout locally. Dialog fades in 180ms with browser-managed focus. | Immediate open and close. |
| Field note discovery | Atlas marker changes to indicate a text note, once. No rewards gate. | Immediate, same note content. |

## Implementation architecture and phases

Use **React with Vite**, the existing repository entry point and npm scripts. Use modular React components and plain CSS custom properties with existing tooling where helpful. Build static HTML for the landing page, résumé and case routes via React's server renderer during the Vite build, then hydrate it in the browser. Use normal links and pathname-derived content. Keep project data, profile sources and optional activity snapshots in their own data modules. Use CSS transitions, lightweight React interaction state and native diagrams. Keep Three.js, GSAP, scroll interception and a database out of the first release. A live inference service can be evaluated after curated content and operating costs are known.

1. **Foundation** — Generate semantic routes, page metadata and visual tokens. Keep historical anchors and local hosting compatibility. Convert existing imagery and add the field illustration.
2. **Narrative and evidence** — Build arrival, featured project, readable cases, project links and the sourced career record.
3. **Interactive systems** — Add atlas controls, deterministic local retrieval and verification, skill graph, milestones, coding evidence, résumé preview, contact drafting and the field note.
4. **Hardening** — Verify routes, keyboard and touch access, reduced motion, source links, stat empty states and responsive overflow. Target LCP ≤2.5s, CLS ≤0.10 and INP ≤200ms at the 75th percentile. Treat local measurements as lab evidence and track hosting-dependent performance after deployment.
5. **Release** — Deliver the build and instructions in the existing workspace. Live publication requires access to the existing host and a separate deployment action.
