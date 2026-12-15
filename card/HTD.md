# Hidden-Target Development (HTD): setup for a coding agent

*Hide your list. Use it to see your blind spots, not to steer the AI.*

You are an AI coding agent. The person (the **builder**) showed you the HTD card and wants to use HTD in this
project. Follow these steps in order.

## Step 1: check that you can run HTD (do this before anything else)

HTD works only if the agent that explores **never sees the builder's hidden list**. That needs all three:

1. **Files:** you can read and write files on the builder's machine.
2. **A fresh, isolated agent:** you can start an explorer that does not inherit this conversation:
   - Claude Code: a general-purpose **sub-agent** (never a fork; a fork inherits the conversation), or `claude -p "<prompt>"`.
   - Codex: a **sub-agent**, or a separate run with `codex exec --ephemeral "<prompt>"`.
3. **A place the explorer is never pointed at:** a folder outside the project, `~/.htd/<project>/<task>/`.

If any of the three is missing (for example, you are a plain chat with no file tools), **stop and tell the builder:**

> "HTD needs a coding agent that can start a separate agent and keep a file away from it, such as Claude Code or
> Codex. In this chat I would see your list myself, which defeats the method. Open your project in Claude Code or
> Codex and give it the card there."

Do not offer a workaround inside the chat.

If all three are present, tell the builder in one line what you will use (for example, "I will use sub-agents and
keep your list in ~/.htd/shop/explore/"), then continue.

## Step 2: install the skill

The full method is a skill at https://github.com/chengzhen-guo/hidden-target-development, folder
`skill/hit-the-target/` (SKILL.md plus templates, scripts and examples). Copy that whole folder into:

| Tool | Project-level folder | Or user-level |
|---|---|---|
| Claude Code | `.claude/skills/hit-the-target/` | `~/.claude/skills/hit-the-target/` |
| Codex | `.agents/skills/hit-the-target/` | `~/.agents/skills/hit-the-target/` |

For example: `git clone --depth 1 https://github.com/chengzhen-guo/hidden-target-development /tmp/htd` and copy
`/tmp/htd/skill/hit-the-target`. Ask before installing if the builder's settings require it. If you cannot reach
GitHub, say so and follow the short rules on the card plus Step 4 below.

Then read `SKILL.md` and follow its **Mode A** (Claude Code). In Codex, Mode A applies the same way: where it says
"sub-agent" use a Codex sub-agent or `codex exec --ephemeral`, and where it says CLAUDE.md read "AGENTS.md".

## Step 3: start

Run `/htd init` (Claude Code) or do what `/htd init` describes (Codex). In short:
- Ask the builder, in one message: the idea, who it is for and where, what they need now and how deep, and which
  files the explorer may read.
- Move any example, "like X" or chosen solution from their words to the hidden list, unless they mark it a must-have.
- Ask the builder to write their own rough list (6 to 12 items, weight 1 nice, 2 expected, 3 fails without it).
  Do not draft it for them. Save it in the secret folder only.

## Step 4: rules that protect the list (the part that is easy to get wrong)

- The list lives only in `~/.htd/<project>/<task>/`. **Never** write list items into CLAUDE.md, AGENTS.md,
  AGENTS.override.md, memory files, rules files, commit titles or branch names: both tools pass some of these to
  every agent (Claude Code sub-agents also receive CLAUDE.md and recent commit titles; Codex loads AGENTS.md).
- The explorer gets only the brief, the builder's direction sentences, its own earlier reports and the files the
  builder allowed. Never the list, its items, keywords or areas.
- Each round: explore, score against the list with a fresh judge, show the builder **one decision card** (under 200
  words), apply their answers, next round. Default 3 rounds. The builder decides only at the start and once per round.
- Every score report has a **"Beyond your list"** section and the warning: "100% of your list covered means your
  list was small, not that you are done."
- At the end, report the builder's cost: decisions made and words written.

## What the builder should expect

About 10 minutes at the start, then a few minutes of reading per round. Each round starts several agents, which
uses your plan's quota or API credit. HTD is early research: its tested parts are "do not show the AI your list"
and "look at what was beyond it"; it has not been shown to beat a plain "keep going, add more" on total findings.

Method v0.1: https://doi.org/10.5281/zenodo.25164214 · Chengzhen (Steven) Guo, P.Eng. · Text CC BY 4.0, code MIT.
