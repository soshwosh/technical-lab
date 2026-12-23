# Session: Port to Monorepo
**Date:** 2024-12-23
**Type:** Maintenance / Live Code (kinda)

## Guiding Questions / Ideas
I want to port this repo to a monorepo structure to avoid a bunch of bloat from many small projects each with their own node_modules folder.
I also want to learn how to upkeep a monorepo over time.

## Key Takeaways
The main steps were:
- Delete the `/node_modules`'s and `package-lock.json`'s from each of the mini projects I had so far.
- Create a root level `package.json` and in it, define each sub-folder under /session as it's own workspace.
- Run `yarn` to check the `package.json` in each of the workspaces and install the packages in a `node_modules` at the root of the repo.

I also set up some scripts to make running/using the workspaces a bit snappier.

A `package.json` doesn't actually need all that much. I'm used to longer ones with a lot of configs, but the one I wrote for this monorepo setup is super small.

## Artifacts & Resources
Nothing this time, other than the root-level `package.json`.

## Remaining Questions / Follow-ups
I used my Claude Pro license through NOIRLab to generate a guide for setting this up. The prompt, after a few turns, essentially was:

```
Write a step-by-step guide, in order, for converting my existing repo
https://github.com/soshwosh/technical-lab into a monorepo. I'll use it to try
out frontend tutorials and examples: mostly React and Next.js, but later also
other frontend/middleware frameworks, style frameworks, ORMs and databases.

- Review the latest state of the repo first, including any unmerged branches,
  and base the guide on what's there.
- Use Yarn v1.22.22 workspaces, not pnpm or npm.
- Cover only porting what's currently in the repo. Don't include database
  setup or creating new projects.
- Include a root package.json script so that `yarn ws <name>` runs
  `yarn workspace <name> start`.
- Test the steps on a scratch copy, and tell me what you couldn't verify.
  Don't change my repo.
```

It went pretty well. It offered to open a PR with all the changes I'd need, but I opted to write it out myself since I'm unfamiliar with monorepo setup and managing yarn workspaces. In the future, it would be interesting to try out having Claude open a PR directly for something I've already got the hang of myself.


