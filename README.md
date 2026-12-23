# Technical Lab
A space for deep-diving and test-driving random technical topics in 1-hour sessions with a senior developer / technical mentor.

## Sessions
To keep everything nicely scoped so the labs stay productive, the sessions will fall into one of the two following types:
- **Discussion:** For high-level or complex topics that may be too big for a 1-hour code sandbox without lots of prep work. For understanding underlying design, protocols, or theory. Building technical communication and presentation skills.
- **Live Code:** For specific and atomic topics that are best understood by writing code, or for testing out a framework or pattern you haven’t had the chance to during your day-to-day work tasks. Building practical technical skills.

We'll probably do a little of both in each lab, but thinking about it this way will keep us from biting off more than we can chew. 

## Artifacts & Organization
The artifacts for each session can be found within the "Sessions" folder. Each session will get it's own folder named by the date and topic of the session. There'll be a README for each session to jot down key ideas, questions, resources, and to link to other artifacts. 

Other artifacts may include diagrams, in the case of the Discussion sessions, and code, in the case of the Live Code sessions.

### Using the Monorepo Structure for Mini Code Projects
On 12/23/2026, I ported the repo to a monorepo. Moving forward, when trying new live-coding exercises:
1. Create the session-specific folder under /sessions, following the current folder naming pattern (YYYY-MM-DD-[topic])
2. Add a MEETING_NOTES.md in the session-specific folder
3. Generate the project:
```
# React with Vite; use --template react-ts for TypeScript
yarn create vite my-topic-exercise --template react --no-interactive

# Next.js
yarn create next-app my-topic-exercise --yes --use-yarn --disable-git
```
4. Navigate back out to the root, install packages, and run the project:
```
cd ../..
yarn install
yarn ws my-topic-exercise dev
```
Use `yarn dev` because `yarn start` won't work for Vite and un-built NextJS apps.

Some important details:
- Projects must sit at /sessions/*/[project], according the workspaces mapping I've defined in the root `package.json`.
- Use unique, specific names for the projects. `yarn ws` finds the workspaces by the `name` attribute in their individual `package.json`s.
- If you set up a project without a generator and write a `package.json` by hand, be sure to add a `version` attribute to it or Yarn 1 will skip it. The Vite/NextJS template genertors will add it automatically.
- Keep only the root lockfile! If any get generated in the `sessions/*/*` level, delete them.
- Add packages to the projects themselves, not the root: `yarn workspace <project> add <package>

## Topics
Find a backlog of interesting topics to tackle in future labs in the issues for this project.