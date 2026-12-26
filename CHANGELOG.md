# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [0.16.31](https://github.com/korchasa/flowai/compare/v0.16.30...v0.16.31) (2026-12-26)


### Bug Fixes

* **acceptance:** carry AGENTS.md edits of setup() into CLAUDE.md ([b950397](https://github.com/korchasa/flowai/commit/b950397da4dfbf37548afbc1f35ed482241cf0fa))
* **acceptance:** measure a skill at the effort it declares ([f8d5a81](https://github.com/korchasa/flowai/commit/f8d5a814ca0901bbdfbb511dc12b82617b445769))
* **core:** draft a plan despite conflicting requirements ([64e2116](https://github.com/korchasa/flowai/commit/64e211661d7d97c2885d6c56c4c59bf755394e0b))
* **investigate:** show initial and final probabilities in the report ([144062d](https://github.com/korchasa/flowai/commit/144062d635a7ed3cf9515b171058a99a1ee3d1cd))
* **tasks-overview:** quote the storage rules in the script and report ([a3ee45f](https://github.com/korchasa/flowai/commit/a3ee45f622328291abc04ff39c97e56622fb7f88))


### Agent Changes

* **root-cause-and-fix:** compare effort before reading skill texts ([86e465d](https://github.com/korchasa/flowai/commit/86e465de5719e49f4e192300b6b2470eae9ce8fb))


### Tests

* **core:** repair scenarios that failed correct runs ([3ab80f6](https://github.com/korchasa/flowai/commit/3ab80f6672e054864096674687f7fc98cd49aca8))
* **plan:** keep the back-pointer scenario inside planning ([3a67a97](https://github.com/korchasa/flowai/commit/3a67a974e521c840a231214576ac5b3636f12ac2))

### [0.16.30](https://github.com/korchasa/flowai/compare/v0.16.29...v0.16.30) (2026-12-26)


### Bug Fixes

* **skills:** stop rendering the closing step with its number twice ([2a8e82e](https://github.com/korchasa/flowai/commit/2a8e82ecfed1e867b991f5cd43de04edd96d4dfd))


### Agent Changes

* **acceptance:** check the raw session when a RED run passes ([86e676f](https://github.com/korchasa/flowai/commit/86e676f9738c6e65945696413e072f2e9c957466))


### Documentation

* name a private project in general words ([d50f7d3](https://github.com/korchasa/flowai/commit/d50f7d3dcf4503d4d54e523cc3408857a7ef9341))
* **research:** record why a composite skill stays one file ([c4996b5](https://github.com/korchasa/flowai/commit/c4996b54d41d7d09197a3102120584fd844e471e))

### [0.16.29](https://github.com/korchasa/flowai/compare/v0.16.28...v0.16.29) (2026-12-26)


### Bug Fixes

* **acceptance:** show a second message of a turn as its own reply ([1a2a75a](https://github.com/korchasa/flowai/commit/1a2a75a7a39f3e19b7dafe57ee07d706109239f4))
* **core:** block a turn only for links that will not open ([bd93c16](https://github.com/korchasa/flowai/commit/bd93c16852374d714f4abaeafbfa95fda350b37a))
* **core:** check chat links to files in the project root ([80e686f](https://github.com/korchasa/flowai/commit/80e686f68e55e65409587874c7abcac18feedb6a))
* **core:** resolve chat links from the session root, decode escapes ([9509838](https://github.com/korchasa/flowai/commit/9509838ea15e4e0e0ed5b0f7e6ccaac5ecdd075e))

### [0.16.28](https://github.com/korchasa/flowai/compare/v0.16.27...v0.16.28) (2026-12-26)


### Features

* **acceptance:** split failures by cause and re-run them on the base ([9f742ff](https://github.com/korchasa/flowai/commit/9f742ffd21df75973ace5604f8995df615787a21))
* **check:** catch scenarios that cannot start, warn on untracked files ([238a928](https://github.com/korchasa/flowai/commit/238a928870227e81a3fdaf5f9742baba990873ed))


### Bug Fixes

* **acceptance:** name the sandbox branch main on every host ([9f6e6d8](https://github.com/korchasa/flowai/commit/9f6e6d8398bd4bab947692a9646793578f5f127d))


### Agent Changes

* **bench:** bring the campaign instructions in line with the runner ([7d311cc](https://github.com/korchasa/flowai/commit/7d311cc89e70f1a68bb6df60a6b79242081865f4))


### Documentation

* point commit references at the rewritten history ([f2a63e1](https://github.com/korchasa/flowai/commit/f2a63e16bc1183fe1706ad2f2ad9ceee94fcf3eb))
* **research:** measured advice on setting up and prompting top models ([ac1845c](https://github.com/korchasa/flowai/commit/ac1845cbbca22bafa8eeb97fbc4a81cdf15de3d9))

### [0.16.27](https://github.com/korchasa/flowai/compare/v0.16.26...v0.16.27) (2026-12-23)


### Features

* **bench:** run Claude campaigns at the asked effort and for less ([8e12053](https://github.com/korchasa/flowai/commit/8e12053493b5a49f4ceb8441e276572e4945b446))


### Agent Changes

* **acceptance-tests-all:** find every scenario in parallel mode ([797a627](https://github.com/korchasa/flowai/commit/797a62767ecc0484fcb66f8b63570308e5283f3a))
* **framework:** generate skills before a single test in a worktree ([234632d](https://github.com/korchasa/flowai/commit/234632d0b2f0ceced81711dd4488e7d619c6fb7d))


### Documentation

* **research:** fifteen ways to cut the SWE-rebench campaign cost ([b8d3e3c](https://github.com/korchasa/flowai/commit/b8d3e3c75886fa1c445a176b0ad527c4355874eb))
* **tasks:** drop the desktop task mod from task files ([e33001d](https://github.com/korchasa/flowai/commit/e33001d8583fab3c9f8822341b3e8221b3037473))

### [0.16.26](https://github.com/korchasa/flowai/compare/v0.16.25...v0.16.26) (2026-12-23)


### Bug Fixes

* **plan,epic:** name the section that holds the Stop-Analysis rule ([cfa2595](https://github.com/korchasa/flowai/commit/cfa25959d53dc0aaa62ab59c46fb480c667f4d8e))


### Agent Changes

* bring the test and benchmark instructions up to date ([6450476](https://github.com/korchasa/flowai/commit/6450476a0ef67d39e209b4dab5ed153f2739dac8))


### Documentation

* **tasks:** record that user-only commands do not come back ([c07ca18](https://github.com/korchasa/flowai/commit/c07ca180a9bbed8894b62a3afc01f457ae433ec7))

### [0.16.25](https://github.com/korchasa/flowai/compare/v0.16.24...v0.16.25) (2026-12-23)


### Bug Fixes

* **surface-scout:** keep the scout from editing the project ([5e3b9da](https://github.com/korchasa/flowai/commit/5e3b9da2d2d24ce415d2c10d5eb59e15ae3cac22))

### [0.16.24](https://github.com/korchasa/flowai/compare/v0.16.23...v0.16.24) (2026-12-23)


### Bug Fixes

* **finish-session:** push past foreign edits the remote also touched ([c664c9f](https://github.com/korchasa/flowai/commit/c664c9f14e8ead170642ed05bfbac975dd6b501c))


### Agent Changes

* **shell:** warn that git grep -E ignores \b on macOS ([bdf33eb](https://github.com/korchasa/flowai/commit/bdf33eb5b408b34ae806815d8f020fecd61d3686))
* tell how to push over foreign edits and what stops plugin sync ([741f402](https://github.com/korchasa/flowai/commit/741f402a755d491592de010c32ba7dd4aa7310ca))

### [0.16.23](https://github.com/korchasa/flowai/compare/v0.16.22...v0.16.23) (2026-12-23)


### Bug Fixes

* **plan:** keep details of other projects out of the task file ([ab3af02](https://github.com/korchasa/flowai/commit/ab3af02709f7ce62528ebecd9db5acb88d181401))


### Chores

* **repo:** keep work data out of the public repository with git hooks ([fc68f35](https://github.com/korchasa/flowai/commit/fc68f359145dbcda7704e93fa1652c75c7694cbe))

### [0.16.22](https://github.com/korchasa/flowai/compare/v0.16.21...v0.16.22) (2026-12-23)


### Bug Fixes

* **acceptance:** run the claude arm at the configured effort ([bee1d4d](https://github.com/korchasa/flowai/commit/bee1d4d8ff5bb207f46a61bc5d0a9f57ae0231cc))
* **finish-session:** let foreign edits hold up neither finish nor archive ([f753c1a](https://github.com/korchasa/flowai/commit/f753c1add482e028e1262ea27a60c1d3c4e95535))


### Agent Changes

* **plugins:** state how local plugin installs load per account ([a821e95](https://github.com/korchasa/flowai/commit/a821e959a92e09460168e67e2e8d0f38e1153310))


### Documentation

* **tasks:** close finished tasks and narrow stale ones ([87c908f](https://github.com/korchasa/flowai/commit/87c908f8dfa08f09ed8810bd603fcfd46ecbb343))
* **tasks:** generalise details of a private project in task notes ([26410dd](https://github.com/korchasa/flowai/commit/26410dd8d748b11a0523b5e786cb72b34d8b9029))

### [0.16.21](https://github.com/korchasa/flowai/compare/v0.16.20...v0.16.21) (2026-12-23)


### Features

* **core:** keep the Definition of Done current beside the action points ([e4f3e0e](https://github.com/korchasa/flowai/commit/e4f3e0e6694fc53b39b635242d2e43096dde50b8))


### Documentation

* status follows the Definition of Done in the project rules too ([de7af4d](https://github.com/korchasa/flowai/commit/de7af4d07cf46e6d045d8396cddbe019be2f3552))
* **tasks:** record the merge of the two-lists branch ([503e8ce](https://github.com/korchasa/flowai/commit/503e8ce6b058f16b82c36650238e421395bc8524))

### [0.16.20](https://github.com/korchasa/flowai/compare/v0.16.19...v0.16.20) (2026-12-23)


### Bug Fixes

* **bench:** refuse to resume a campaign over another framework tree ([1f69c53](https://github.com/korchasa/flowai/commit/1f69c53b94c387371c9c8a9e43b35987ad7ba24d))


### Agent Changes

* **acceptance-tests:** note host-only steps and side-by-side runs ([cc791be](https://github.com/korchasa/flowai/commit/cc791be12e40bf878ccab47947b9468f8d037445))


### Documentation

* **tasks:** keep the plan and ship skills, with the measurements ([e6dec6e](https://github.com/korchasa/flowai/commit/e6dec6ef0bc71c385029a4e85d3529de4907abd7))
* **tasks:** list the follow-ups found by the plan and ship experiments ([e3498e7](https://github.com/korchasa/flowai/commit/e3498e7c7296874a9454716ca3df076fa60b5e69))


### Continuous Integration

* stop pinning an exact Deno version ([33b801e](https://github.com/korchasa/flowai/commit/33b801e4cd61f3d018decd62ba7364e4b8f56ca0))

### [0.16.19](https://github.com/korchasa/flowai/compare/v0.16.18...v0.16.19) (2026-12-23)


### Bug Fixes

* **core:** commit only the session's own changes ([2e7de7e](https://github.com/korchasa/flowai/commit/2e7de7e9b6aec2e158ef446de3a9e09c742fe5da))

### [0.16.18](https://github.com/korchasa/flowai/compare/v0.16.17...v0.16.18) (2026-12-20)


### Features

* **core:** existing code outranks a stale instruction file ([ef7be17](https://github.com/korchasa/flowai/commit/ef7be178d84b8cf811131318c1ddb72fde1e013e))


### Tests

* **core:** measure two priority sentences for the AGENTS.md template ([2402e80](https://github.com/korchasa/flowai/commit/2402e80fe82744972f35247c6dfa2199745f2c21))


### Documentation

* **research:** measure whether emphatic wording in skills hurts current models ([796a43b](https://github.com/korchasa/flowai/commit/796a43bb075cabaefbc29de0f3ec2d2580178f15))
* **research:** re-measure priority sentences on the rewritten template ([9d0aa2e](https://github.com/korchasa/flowai/commit/9d0aa2e7d4fa5a013a375b7fd67313174acfd340))


### Agent Changes

* **chat-links:** keep the working directory inside the project ([e3f2d33](https://github.com/korchasa/flowai/commit/e3f2d33db7aaee05b866f82fddd4ce592a9beed4))

### [0.16.17](https://github.com/korchasa/flowai/compare/v0.16.16...v0.16.17) (2026-12-20)


### Features

* **core:** rename ship-task skill to ship-from-plan ([b97eee9](https://github.com/korchasa/flowai/commit/b97eee976571038c44059d65b529fb5c0a136cc4))


### Agent Changes

* fmt.exclude covers only fixture dirs, scenario mod.ts is formatted ([999758c](https://github.com/korchasa/flowai/commit/999758ca507ca7b8ed8a05e2c2d7cca0cf6acfc2))

### [0.16.16](https://github.com/korchasa/flowai/compare/v0.16.15...v0.16.16) (2026-12-20)


### Bug Fixes

* **plan:** write the index row together with the FR section it points at ([9622d78](https://github.com/korchasa/flowai/commit/9622d7803a1e532ec5f3fa9d6d8f4b18ef5561bb))


### Documentation

* **tasks:** action points for the index-row task ([433c574](https://github.com/korchasa/flowai/commit/433c57461354beef5b6c628c8023f4ebe661ab24))

### [0.16.15](https://github.com/korchasa/flowai/compare/v0.16.14...v0.16.15) (2026-12-20)


### Bug Fixes

* **write-agent-benchmarks:** drop the broken config.json link ([9dff4ce](https://github.com/korchasa/flowai/commit/9dff4ce127bab3762d6dc96ed1980c37b6b4e4e1))


### Agent Changes

* match timeout and model facts in dev instructions to the code ([db0cb3f](https://github.com/korchasa/flowai/commit/db0cb3f867e9de0a582526de8f4fad1704c44b02))

### [0.16.14](https://github.com/korchasa/flowai/compare/v0.16.13...v0.16.14) (2026-12-20)


### Features

* **tasks:** action points kept current in every task file ([9f49459](https://github.com/korchasa/flowai/commit/9f4945946396a40414c962e22854f7782714818e))


### Tests

* **push:** give the divergence scenario's peer clone a git identity ([bde24ab](https://github.com/korchasa/flowai/commit/bde24ab0c1eb8ea8ccbe5af177293a7ba4006516))


### Code Refactoring

* **core:** drop the plan-tracking rule from short skills ([612917b](https://github.com/korchasa/flowai/commit/612917bcf2e3fcc7a4abbce054ed32050afa811b))

### [0.16.13](https://github.com/korchasa/flowai/compare/v0.16.12...v0.16.13) (2026-12-20)


### Bug Fixes

* **acceptance:** stop judge and sandbox defects failing correct runs ([686d8ad](https://github.com/korchasa/flowai/commit/686d8ad2ff869400619dc4038055fe62ea3f7364))
* **skills:** correct stale counts, step refs and paths in skill texts ([ffa38f0](https://github.com/korchasa/flowai/commit/ffa38f0c9b4718a92fdc04544072b65e3bf1698e))


### Code Refactoring

* **framework:** rewrite instructions and skills in a plainer register ([996f347](https://github.com/korchasa/flowai/commit/996f3477afc210e69aafd3668f3b6ff184872eaf))

### [0.16.12](https://github.com/korchasa/flowai/compare/v0.16.11...v0.16.12) (2026-12-20)


### Features

* **session-status:** name the session, keep found work, set status the project's way ([17e8212](https://github.com/korchasa/flowai/commit/17e82123f8502997282004767a945c5de24712dc))

### [0.16.11](https://github.com/korchasa/flowai/compare/v0.16.10...v0.16.11) (2026-12-20)


### Bug Fixes

* **acceptance:** key trigger scenarios on installed skill frontmatter ([ccef2f6](https://github.com/korchasa/flowai/commit/ccef2f6d92a258267709dc642dfc61a2766a65b4))


### Tests

* **acceptance:** make negative trigger scenarios optional ([66378cb](https://github.com/korchasa/flowai/commit/66378cb9fb68d635c4b910ce8d4b27d2912429df))

### [0.16.10](https://github.com/korchasa/flowai/compare/v0.16.9...v0.16.10) (2026-12-19)


### Features

* **finish-session:** push without questions ([fa10fd6](https://github.com/korchasa/flowai/commit/fa10fd61f8f3e0d874ab32f902d23684a2d89095))


### Agent Changes

* load .env in the acceptance-test hand-off command ([7a29410](https://github.com/korchasa/flowai/commit/7a29410f4d66494a0046e7107cb2c5dbece358bb))

### [0.16.9](https://github.com/korchasa/flowai/compare/v0.16.8...v0.16.9) (2026-12-19)


### Features

* **session-status:** tick every checklist and derive the task header ([add3713](https://github.com/korchasa/flowai/commit/add37138c815a36c8c2553ff97110ccbfd657afd))

### [0.16.8](https://github.com/korchasa/flowai/compare/v0.16.7...v0.16.8) (2026-12-19)


### Bug Fixes

* **acceptance:** repair invalid JSON escapes in the claude judge reply ([896600f](https://github.com/korchasa/flowai/commit/896600f96ced84118f80503e3a675bd101c11b1b))


### Documentation

* **modes:** close FR-MODES and the reply-modes-pack task ([00912d1](https://github.com/korchasa/flowai/commit/00912d1cc29ec39efda8b2f81ce7b40654a9ef42))
* **modes:** record that concise-mode gets no answer-length cap ([5a8fe96](https://github.com/korchasa/flowai/commit/5a8fe96273a83a7a20820cf9566637e3f755af5c))


### Agent Changes

* note that slash commands leave no skill call in a scenario trace ([6f3e0d8](https://github.com/korchasa/flowai/commit/6f3e0d8b527b6e1ce49c5d42c97379bb0e9042cf))

### [0.16.7](https://github.com/korchasa/flowai/compare/v0.16.6...v0.16.7) (2026-12-19)


### Features

* **modes:** add the modes pack to switch the session's reply mode ([cff676e](https://github.com/korchasa/flowai/commit/cff676e759dc951585965b333437656c4a67d39a))


### Continuous Integration

* bump the pinned Deno version to 2.9.9 ([f052d5a](https://github.com/korchasa/flowai/commit/f052d5aba46aea37e05275ec340e9d11fddf6c41))

### [0.16.6](https://github.com/korchasa/flowai/compare/v0.16.5...v0.16.6) (2026-12-03)


### Bug Fixes

* **core:** block chat links the desktop app cannot open ([e88833b](https://github.com/korchasa/flowai/commit/e88833b558ad8d36ef904b06587da38f011bcfc9))

### [0.16.5](https://github.com/korchasa/flowai/compare/v0.16.4...v0.16.5) (2026-12-01)


### Features

* **core:** finish-session settles child sessions and notifies the parent ([7654ac4](https://github.com/korchasa/flowai/commit/7654ac4a6b8eb8496c7619e008f71cecf7547746))
* **swarm:** keep a child's state in an ignored working file, not a task file ([211299d](https://github.com/korchasa/flowai/commit/211299d7997aa39ac5dbd78124dd0198918a4dfc))

### [0.16.4](https://github.com/korchasa/flowai/compare/v0.16.3...v0.16.4) (2026-11-28)


### Bug Fixes

* **core:** chat-links-validate checks link targets written in <...> ([17cfa40](https://github.com/korchasa/flowai/commit/17cfa409c609fe8bec524deddcce9342490dd649))


### Agent Changes

* note the load-guard failures and the pack choice rule ([25e8df2](https://github.com/korchasa/flowai/commit/25e8df2e2f58cc6252afdfc66e37c71c7f89e451))

### [0.16.3](https://github.com/korchasa/flowai/compare/v0.16.2...v0.16.3) (2026-11-18)


### Features

* **core:** move session-status from the swarm pack to core ([d50ec8e](https://github.com/korchasa/flowai/commit/d50ec8e4a0a3c4d21d8ca07d50d90ee38b93c878))


### Documentation

* **tasks:** record the session status of the reflect skill work ([b453e0b](https://github.com/korchasa/flowai/commit/b453e0b1f38078e1649249e0555f3081fcd80760))

### [0.16.2](https://github.com/korchasa/flowai/compare/v0.16.1...v0.16.2) (2026-11-18)


### Features

* **core:** accept a task link as a Rationale when the task states the reason ([7d8990a](https://github.com/korchasa/flowai/commit/7d8990a4e83fe979dd6a4991be98f132bccd3412))

### [0.16.1](https://github.com/korchasa/flowai/compare/v0.16.0...v0.16.1) (2026-11-18)


### Features

* **core:** require a Rationale for design decisions in the SDS template ([dce44be](https://github.com/korchasa/flowai/commit/dce44be16919cca23273e6c2891be53fab869835))

## [0.16.0](https://github.com/korchasa/flowai/compare/v0.15.2...v0.16.0) (2026-11-17)


### ⚠ BREAKING CHANGES

* **core:** the standalone `reflect` and `reflect-gate` skills
are removed. The atom stays and has no target in the manifest; the
generator accepts an atom without a standalone skill.

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>

### Features

* **core:** let the reflect phase maintain project skills ([2766dca](https://github.com/korchasa/flowai/commit/2766dca571caac98b18d1559391e03d8b10d9d7b))
* **core:** run the reflect phase in finish-session ([cdceadc](https://github.com/korchasa/flowai/commit/cdceadce5b6eb7d44d61bbb875fe8fe6be5b4d59))


### Bug Fixes

* **bench:** confine sandbox pip installs to the sandbox venv ([368aee1](https://github.com/korchasa/flowai/commit/368aee115093745cdd5cfe952a933579c386a608))

### [0.15.2](https://github.com/korchasa/flowai/compare/v0.15.1...v0.15.2) (2026-11-13)


### Bug Fixes

* **bench:** confine sandbox pip installs to the sandbox venv ([5242ee4](https://github.com/korchasa/flowai/commit/5242ee4d0c68e461cf93e32dc493662c0ea3958b))


### Agent Changes

* record three lessons from shipping the swarm pack ([ec4822b](https://github.com/korchasa/flowai/commit/ec4822bd4da8756fbffc7f08db2aebf507fa1902))

### [0.15.1](https://github.com/korchasa/flowai/compare/v0.15.0...v0.15.1) (2026-11-10)


### Features

* **swarm:** add the swarm pack for a manager and its child sessions ([339c45e](https://github.com/korchasa/flowai/commit/339c45e1821c9bd08f28d67e3f3113d7cb788478))

## [0.15.0](https://github.com/korchasa/flowai/compare/v0.14.45...v0.15.0) (2026-11-10)


### ⚠ BREAKING CHANGES

* **packs:** the flowai-engineering plugin drops eight skills and
flowai-devtools drops three.

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>
* **packs:** the flowai-beta, flowai-deno, flowai-memex and
flowai-typescript plugins are no longer published.

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>

### Features

* **packs:** remove eleven skills the agent works without ([2b7d4a2](https://github.com/korchasa/flowai/commit/2b7d4a295b72da2371f490c065b75076695bf524))
* **packs:** remove the beta, deno, memex and typescript packs ([9f56f39](https://github.com/korchasa/flowai/commit/9f56f39640a1ca73ba1e4b8bdb498af7452a650f))


### Chores

* **dev:** count loads of flowai skills across both config roots ([3e0288f](https://github.com/korchasa/flowai/commit/3e0288f3e99137b9535f78b9167fdd4dd46bb904))

### [0.14.45](https://github.com/korchasa/flowai/compare/v0.14.44...v0.14.45) (2026-11-10)


### Features

* **core:** add check-goals and finish-session skills ([81666a7](https://github.com/korchasa/flowai/commit/81666a70dd1cca34359527dc60d7ece01269084d))

### [0.14.44](https://github.com/korchasa/flowai/compare/v0.14.43...v0.14.44) (2026-10-24)


### Features

* **benchmark:** run the SWE-rebench A/B on Claude Code sonnet-5.5 ([81be0a7](https://github.com/korchasa/flowai/commit/81be0a72dd6f18bf5c77c5080ae40847ebc3f8e6))


### Bug Fixes

* **implement,review:** never stash the work to look at the parent revision ([c8784f2](https://github.com/korchasa/flowai/commit/c8784f2f87db7227a32538ad1b30f104e1c1a3d2))
* **implement,review:** take one background record of the failing tests ([daa54c9](https://github.com/korchasa/flowai/commit/daa54c9975a808151b4080d8e9dd36c96f08f39f))
* **review:** run only the covering test modules on the parent revision ([8472d1a](https://github.com/korchasa/flowai/commit/8472d1a6237551576f785cc7c4f6d2078224a1c3))


### Documentation

* **tasks:** close the rule-6 item of chat-rules-claude-reds ([53b3df9](https://github.com/korchasa/flowai/commit/53b3df91f6f53b9e0f64b6a96f202548dd79805c))


### Continuous Integration

* bump the pinned Deno version to 2.9.8 ([a5efb7d](https://github.com/korchasa/flowai/commit/a5efb7da6debac66b6ff7104e97f3a339e903bb7))

### [0.14.43](https://github.com/korchasa/flowai/compare/v0.14.42...v0.14.43) (2026-10-18)


### Bug Fixes

* **agents-rules:** make rule 6 hold on the default claude arm ([1c66ce8](https://github.com/korchasa/flowai/commit/1c66ce8364e0f8bb4106e4796141925811d77623))
* **core:** carry the new rule-6 wording into every question format ([8597ad0](https://github.com/korchasa/flowai/commit/8597ad0d8a86ea50bc82f470529ebd838f3d90a2))


### Tests

* **agents-rules:** calibrate the option-standalone judge on claude ([10fc6f5](https://github.com/korchasa/flowai/commit/10fc6f59d120e7c3b666e70335a62cf53d78a786))
* **agents-rules:** close the group-pointer gap in option-standalone ([27b2f22](https://github.com/korchasa/flowai/commit/27b2f22067f7e3f44eba67452910e9859c309867))

### [0.14.42](https://github.com/korchasa/flowai/compare/v0.14.41...v0.14.42) (2026-10-18)


### Bug Fixes

* **agents-rules:** repair four chat-writing reds on the claude arm ([50c7aae](https://github.com/korchasa/flowai/commit/50c7aae4686e8b36fedf5ae35b4920383492f771))

### [0.14.41](https://github.com/korchasa/flowai/compare/v0.14.40...v0.14.41) (2026-10-18)


### Bug Fixes

* **acceptance:** hold a claude turn while a background notice is owed ([cbe4b1c](https://github.com/korchasa/flowai/commit/cbe4b1cb248467a914634606f5c4f5a8af94ee8d))


### Tests

* **acceptance:** name the owed-notice marker in the judge's trace legend ([42f4883](https://github.com/korchasa/flowai/commit/42f48832200d0564ef3ddac178edd6568527720e))

### [0.14.40](https://github.com/korchasa/flowai/compare/v0.14.39...v0.14.40) (2026-10-18)


### Bug Fixes

* **plan:** stop after the plan and give every option set its trade-offs ([4c81a27](https://github.com/korchasa/flowai/commit/4c81a27629bc2acc1fec5b771dd9bac44224da5a))

### [0.14.39](https://github.com/korchasa/flowai/compare/v0.14.38...v0.14.39) (2026-10-18)


### Features

* **devtools:** engineer-command writes one IDE slash-command file ([b1f0c6d](https://github.com/korchasa/flowai/commit/b1f0c6d3d2ae344e1feec7a9af3d01ab4c8b9424))


### Bug Fixes

* **commit:** run no project check in the standalone commit ([b997ae1](https://github.com/korchasa/flowai/commit/b997ae14e8e4086ed9343f6491429e42f4e6bd23))
* **engineering:** current Codex manifest and resolvable devtools links ([b33e3ef](https://github.com/korchasa/flowai/commit/b33e3ef7774bf5b31ac5bb40e412a9348b412c81))
* **engineering:** restore the Codex manifest and devtools link fix ([091bd82](https://github.com/korchasa/flowai/commit/091bd820e182f7fb5bdd1bac723d6d0b6a77df64))

### [0.14.38](https://github.com/korchasa/flowai/compare/v0.14.37...v0.14.38) (2026-10-18)


### Bug Fixes

* **reflect:** claim a named transcript file in the description ([1b4a544](https://github.com/korchasa/flowai/commit/1b4a544803c385781c8514e8e4e992bfe6f2dce8))
* **setup-ai-ide-devcontainer:** ask the Step 4 questions instead of defaulting ([1c4291e](https://github.com/korchasa/flowai/commit/1c4291e77c3c719b6f6e390195e893c3d0e64afe))


### Tests

* **acceptance:** give the judge a legend of the trace markers ([d62166e](https://github.com/korchasa/flowai/commit/d62166ec718343ea84e25d48e03213f56ba41c96))

### [0.14.37](https://github.com/korchasa/flowai/compare/v0.14.36...v0.14.37) (2026-10-18)


### Bug Fixes

* **review:** keep the standalone review hands-off after the verdict ([5020bc0](https://github.com/korchasa/flowai/commit/5020bc025e14300b9f46d914e26369b6788b2d0b))

### [0.14.36](https://github.com/korchasa/flowai/compare/v0.14.35...v0.14.36) (2026-10-18)


### Features

* **core:** add a mandatory Rationale field to the SRS FR template ([1967681](https://github.com/korchasa/flowai/commit/1967681207eb2ebb9b7a4833fd1a0ba59d9df455))


### Continuous Integration

* pin the Deno version in .dvmrc for CI and deno task check ([644e35b](https://github.com/korchasa/flowai/commit/644e35bb6441889b83f6bd2ff4d4c4aa8fb3fb3b))


### Documentation

* **tasks:** close pin-deno-version after green CI ([44ce56b](https://github.com/korchasa/flowai/commit/44ce56b7151dd352d68838f0fa16414f4066e6c4))
* **tasks:** close retire-flowai-cli-docs after the devcontainer scenario ([2319c6e](https://github.com/korchasa/flowai/commit/2319c6e86f5b4cde2522c8cde2050c9da250b3cc))


### Tests

* **acceptance:** make scenario setup arm-neutral via SandboxContext ([491835a](https://github.com/korchasa/flowai/commit/491835a74be119788d3fd5eaf5c3d32d792a21bc))

### [0.14.35](https://github.com/korchasa/flowai/compare/v0.14.34...v0.14.35) (2026-10-18)


### Bug Fixes

* **acceptance:** give each runner process its own run dir ([cf137b7](https://github.com/korchasa/flowai/commit/cf137b78086c2bb30ae7dd7d883c879c8ce3c985))
* **acceptance:** take ai-ide-cli 3.0.3 for symlink-safe client-fs writes ([b31ba4a](https://github.com/korchasa/flowai/commit/b31ba4a53e15bb3c05e9d871b4caf1a821091c27))
* **write-prd:** ask before drafting, recommend every number, number every question ([2e574a4](https://github.com/korchasa/flowai/commit/2e574a4a30e48f4cacd7e61e68eaed2a3993662b))


### Agent Changes

* **acceptance:** resample both sides before calling a parity mismatch a regression ([328a495](https://github.com/korchasa/flowai/commit/328a4953d107094f7ae61ebd235e86212f6c30e1))


### Chores

* **deps:** restore the lock entries the CI deno resolves ([46cb09c](https://github.com/korchasa/flowai/commit/46cb09c852e0027632e0bcbb006f5977994dcfe6))

### [0.14.34](https://github.com/korchasa/flowai/compare/v0.14.33...v0.14.34) (2026-10-18)


### Features

* **core:** tasks-overview writes its own status script ([ca8df7a](https://github.com/korchasa/flowai/commit/ca8df7a95aeac5263a85bfe29df5eda73e8b88ab))


### Agent Changes

* **acceptance:** resample both sides before calling a parity mismatch a regression ([c6fcef0](https://github.com/korchasa/flowai/commit/c6fcef0a67787714bb95d1176074fc93d328b4bc))

### [0.14.33](https://github.com/korchasa/flowai/compare/v0.14.32...v0.14.33) (2026-10-18)


### Documentation

* **tasks:** plan driving acceptance tests and benchmark through ai-ide-cli ([acc4805](https://github.com/korchasa/flowai/commit/acc4805b32655f2a9ea97261710e49128aef7d4f))


### Chores

* **settings:** drop the autoCompactWindow cap ([5a37d99](https://github.com/korchasa/flowai/commit/5a37d99f58cb01968f86c643f860bcdb1deb7049))


### Code Refactoring

* **acceptance:** drive agents, judge and emulators through ai-ide-cli ([56cf4aa](https://github.com/korchasa/flowai/commit/56cf4aa98f88d20b59477172fd2ef85a0f3857db))

### [0.14.32](https://github.com/korchasa/flowai/compare/v0.14.31...v0.14.32) (2026-10-18)


### Features

* **acceptance:** claude judge over ACP, codex arm on gpt-6-luna ([3b24b80](https://github.com/korchasa/flowai/commit/3b24b80b30ffa7946d2768b79d20b8ca23b0b177))
* **core:** add chat-links-validate turn-end hook ([8047c29](https://github.com/korchasa/flowai/commit/8047c29328b23d4f663b7515aa92fca0f8c50850))
* **core:** forbid catch-all options in questions ([21192ad](https://github.com/korchasa/flowai/commit/21192adf07a43e139b303338afb6cf404b12c6f7))

### [0.14.31](https://github.com/korchasa/flowai/compare/v0.14.30...v0.14.31) (2026-10-10)


### Bug Fixes

* **acceptance-tests:** fail a live judge turn when the app-server dies ([c002521](https://github.com/korchasa/flowai/commit/c002521e0b124d6eca924da05442b5a4e3af4dc4))
* **acceptance-tests:** show the judge task files in year/month folders ([7cbe986](https://github.com/korchasa/flowai/commit/7cbe986fcbfcf710d3d35210749ecbc16916080e))
* **devtools:** report SKILL.md validation through hookSpecificOutput ([17634e2](https://github.com/korchasa/flowai/commit/17634e2392d4a2dfac51c661f40d0434c216a643))
* **hooks:** quote the plugin hook path and pin std versions ([9369238](https://github.com/korchasa/flowai/commit/9369238cb3955c6bab6ee616658175d2910ac240))
* **status:** skip a benchmark rep that is still running ([a5eda33](https://github.com/korchasa/flowai/commit/a5eda335b32eb7a82b5aacbbef1cd22583462ab3))
* **test:** keep live-agent and bench-checkout tests out of a bare run ([6e391ec](https://github.com/korchasa/flowai/commit/6e391ec02aa30324f8a0a760bfedbe2b64f70471))


### Documentation

* align install, init and test instructions with the plugin build ([e47defd](https://github.com/korchasa/flowai/commit/e47defd990a524c13c00fee59fb4f636b7bb602a))

### [0.14.30](https://github.com/korchasa/flowai/compare/v0.14.29...v0.14.30) (2026-10-07)


### Bug Fixes

* **plan,review:** turn the four stable sweep failures green ([32d369a](https://github.com/korchasa/flowai/commit/32d369a4ef9cb025d3313746d7c53676e0504efd))


### Agent Changes

* integrate upstream by commit-then-merge, never stash ([2b8603f](https://github.com/korchasa/flowai/commit/2b8603f828b92d18ecc7aa08d37432dcd245677f))

### [0.14.29](https://github.com/korchasa/flowai/compare/v0.14.28...v0.14.29) (2026-10-07)


### Features

* **acceptance:** report provider-aborted runs as infrastructure ERROR ([5587f8f](https://github.com/korchasa/flowai/commit/5587f8f5db3b8a911fd9cbebe674f57b7cfd74dc))

### [0.14.28](https://github.com/korchasa/flowai/compare/v0.14.27...v0.14.28) (2026-10-07)


### Bug Fixes

* **write-prd:** ask for missing numeric targets with a recommended value ([3bde5b4](https://github.com/korchasa/flowai/commit/3bde5b4d32636bc96da980cca015bd470f806305))

### [0.14.27](https://github.com/korchasa/flowai/compare/v0.14.26...v0.14.27) (2026-10-07)


### Bug Fixes

* **acceptance-tests:** ask the codex agent to question in its reply ([a6b5351](https://github.com/korchasa/flowai/commit/a6b5351bfe82693b3a27afc2237542849beb1e28))

### [0.14.26](https://github.com/korchasa/flowai/compare/v0.14.25...v0.14.26) (2026-10-07)


### Bug Fixes

* **agents-rules:** tie the option title to its letter or number ([397abb4](https://github.com/korchasa/flowai/commit/397abb47be15aa00884d67b5ae587a1a6a8f20b5))

### [0.14.25](https://github.com/korchasa/flowai/compare/v0.14.24...v0.14.25) (2026-10-07)


### Bug Fixes

* **agents-rules:** every analysed option opens with an Essence line ([5937934](https://github.com/korchasa/flowai/commit/59379347346575604113c13632f90dad1425da8d))

### [0.14.24](https://github.com/korchasa/flowai/compare/v0.14.23...v0.14.24) (2026-10-07)


### Bug Fixes

* **agents-rules:** every option of a question stands on its own ([a10e273](https://github.com/korchasa/flowai/commit/a10e273463fbe47e08b6b7e1fb14268e42e70d97))

### [0.14.23](https://github.com/korchasa/flowai/compare/v0.14.22...v0.14.23) (2026-10-07)


### Bug Fixes

* **hooks:** strip source files in doc-anchors like check-salp ([499d63b](https://github.com/korchasa/flowai/commit/499d63b96d35696c5dd9dac8f80beab9052285c5))

### [0.14.22](https://github.com/korchasa/flowai/compare/v0.14.21...v0.14.22) (2026-10-07)


### Bug Fixes

* **plan:** never reference an FR whose text is recorded nowhere ([79d6375](https://github.com/korchasa/flowai/commit/79d63752cad1d3132bf0e0492bddde4b752dd48b))

### [0.14.21](https://github.com/korchasa/flowai/compare/v0.14.20...v0.14.21) (2026-10-06)


### Bug Fixes

* **plan,review:** a missing requirements document never blocks the cycle ([bd78972](https://github.com/korchasa/flowai/commit/bd78972e351d8ec6e8b2c6133e8281d15c6fa60a))

### [0.14.20](https://github.com/korchasa/flowai/compare/v0.14.19...v0.14.20) (2026-10-06)


### Bug Fixes

* **acceptance:** stop counting a skill search as a skill load ([e466d4a](https://github.com/korchasa/flowai/commit/e466d4ae08c441153e8deb88cd362c15fcfc294b))

### [0.14.19](https://github.com/korchasa/flowai/compare/v0.14.18...v0.14.19) (2026-10-06)


### Bug Fixes

* **push,update:** investigate red CI in a SHA worktree; list missing rules ([18032e4](https://github.com/korchasa/flowai/commit/18032e400ecb331d7b4b9e3f5ea461814daea79f))


### Tests

* **push:** commit the CI mocks in investigates-ci-failure setup ([d7445d4](https://github.com/korchasa/flowai/commit/d7445d426fe989f1558f0fc8fc9abe9317ec2917))
* **ship-task:** let the contract tests run in the rejects fixture ([6588724](https://github.com/korchasa/flowai/commit/6588724bf8ac30d9d7696df6c2390a31b0834f2b))

### [0.14.18](https://github.com/korchasa/flowai/compare/v0.14.17...v0.14.18) (2026-10-06)


### Features

* **core:** open every workflow to the agent, drop user-only commands ([7f20560](https://github.com/korchasa/flowai/commit/7f205603ad847ad855ff21d6c75a370784344a65))

### [0.14.17](https://github.com/korchasa/flowai/compare/v0.14.16...v0.14.17) (2026-10-04)


### Features

* **core:** let the agent invoke commit, review-and-commit and reflect-gate ([d6192e9](https://github.com/korchasa/flowai/commit/d6192e94142baf4279de1301c342988236c3216f))


### Bug Fixes

* **acceptance:** keep each turn's trace in arrival order ([9e11817](https://github.com/korchasa/flowai/commit/9e118175119bfbb4a1d2857b14ec000c09bd0cd7))


### Agent Changes

* **ci:** document merging the CI release commit before a push ([1d57bb1](https://github.com/korchasa/flowai/commit/1d57bb1b8b85237ed36e9ac604571ee314998fce))

### [0.14.16](https://github.com/korchasa/flowai/compare/v0.14.15...v0.14.16) (2026-10-04)


### Bug Fixes

* **dist:** keep primitive unit tests out of the plugin payload ([ab9ae3f](https://github.com/korchasa/flowai/commit/ab9ae3f8425d3602d4fe79b704c6dab2293e5999))

### [0.14.15](https://github.com/korchasa/flowai/compare/v0.14.14...v0.14.15) (2026-09-27)


### Bug Fixes

* **acceptance:** keep the reasoning summary out of the graded reply ([20c074a](https://github.com/korchasa/flowai/commit/20c074a6d5a61b123c440a7cbc16d784299029dc))


### Documentation

* **readability:** reopen the reader-context clause ([4d440cc](https://github.com/korchasa/flowai/commit/4d440cc8728c5f6bd0eafdbe9ea4c20be52a6824))
* **rules:** require option layout that survives Markdown rendering ([c0970fe](https://github.com/korchasa/flowai/commit/c0970fe9651259aaf2c9804c3ecf1e6538bb0f9b))

### [0.14.14](https://github.com/korchasa/flowai/compare/v0.14.13...v0.14.14) (2026-09-22)


### Documentation

* **readability:** measure chat language under the current criterion ([8624e6f](https://github.com/korchasa/flowai/commit/8624e6fd376e9a7a35dfd26eea692a14f2da6b37))


### Tests

* **readability:** prove every meaning item can fail, then close it ([5c081fc](https://github.com/korchasa/flowai/commit/5c081fc33f6496a70bf83311309d721792871e98))


### Build System

* **acceptance:** pin claude-agent-acp 0.81.0 for Opus 5.5 ([cd02f5b](https://github.com/korchasa/flowai/commit/cd02f5b9878358f6f7575b04253090772e51a1ef))

### [0.14.13](https://github.com/korchasa/flowai/compare/v0.14.12...v0.14.13) (2026-09-20)


### Bug Fixes

* **readability:** stop counting a redundant gloss as a language defect ([7e5f564](https://github.com/korchasa/flowai/commit/7e5f5643df79ffebfe53bcb85a4fd7edab3b0524))

### [0.14.12](https://github.com/korchasa/flowai/compare/v0.14.11...v0.14.12) (2026-09-20)


### Features

* **core:** ship the reader-context chat rule with its acceptance set ([6012e68](https://github.com/korchasa/flowai/commit/6012e6821bc262000ecc6fc8a2ecb9ccced97741))


### Bug Fixes

* **acceptance:** key the cache on run settings, honour effort on claude ([3ef8913](https://github.com/korchasa/flowai/commit/3ef8913c4bd7ba91c123f7d4115ceef2af2055d7))


### Agent Changes

* **acceptance:** record what the variant-layout scenarios cost ([a4f194f](https://github.com/korchasa/flowai/commit/a4f194f7b56b41314331b58659296b07a4d0ef7a))


### Documentation

* **readability:** split language and reader-context clauses ([246f22f](https://github.com/korchasa/flowai/commit/246f22f16f8ccdee94d65d64bc63853bfc654b00))
* **srs:** declare FR-MAINT-LANG ahead of its implementation ([42e5a8c](https://github.com/korchasa/flowai/commit/42e5a8cf1f3ccd58a9a1106f0cfe36889338b5c2))
* **tasks:** plan maintenance category 17 for language hygiene ([a5e8531](https://github.com/korchasa/flowai/commit/a5e8531e904c2670ff5108e161fc6e7c4dcb9304))

### [0.14.11](https://github.com/korchasa/flowai/compare/v0.14.10...v0.14.11) (2026-09-19)


### Features

* **core:** give every variant property its own labelled line ([7eb24e5](https://github.com/korchasa/flowai/commit/7eb24e55344ba9e40c686e903d12c67de6155143))


### Documentation

* **agents:** require DoD evidence commands to be satisfiable ([64621d4](https://github.com/korchasa/flowai/commit/64621d4642f1327b42a8ba3e1d9a12d7b9d76a0b))
* **tasks:** close the CI criterion for the flowai-cli retirement ([d31da14](https://github.com/korchasa/flowai/commit/d31da146d5735914872779bec063a2aeacb7a6d0))

### [0.14.10](https://github.com/korchasa/flowai/compare/v0.14.9...v0.14.10) (2026-09-18)


### Bug Fixes

* **setup-ai-ide-devcontainer:** install flowai from the plugin marketplace ([0f158ab](https://github.com/korchasa/flowai/commit/0f158ab97019f7bc2becb64f1a0469eba0307bf1))


### Documentation

* **dist:** retire the archived flowai CLI from the SRS, SDS and CI ([a6a1284](https://github.com/korchasa/flowai/commit/a6a1284a0e6439c0eb0f047c80d3fa7b8ea14b3f))
* **readme:** describe the plugin marketplace as the only channel ([653ea7e](https://github.com/korchasa/flowai/commit/653ea7ef9615d878245cdc1e8afce324226020f2))

### [0.14.9](https://github.com/korchasa/flowai/compare/v0.14.8...v0.14.9) (2026-09-15)


### Documentation

* **agents:** record the two blind spots this session walked into ([2a17d94](https://github.com/korchasa/flowai/commit/2a17d943b809fea932ad31d8f406e52887f78cf4))


### Code Refactoring

* **acceptance-tests:** drop the dead helper and a false evidence ref ([3ad6f17](https://github.com/korchasa/flowai/commit/3ad6f17581ea5bcb8a1fc85045d28afc83f67552))

### [0.14.8](https://github.com/korchasa/flowai/compare/v0.14.7...v0.14.8) (2026-09-15)


### Features

* **acceptance-tests:** report token usage split by cost type ([b8ab2b3](https://github.com/korchasa/flowai/commit/b8ab2b3296147201902e6a1e5df37393bf4463fa))
* **skills:** make every question answerable on its own ([c66e29f](https://github.com/korchasa/flowai/commit/c66e29f83b606e2d4192c9065003b542f169561d))


### Bug Fixes

* **skills:** make diagnose-benchmark-failure harness-agnostic ([e78fe06](https://github.com/korchasa/flowai/commit/e78fe06656e9ad16a4dd73f74275533e03b8a84e))


### Performance Improvements

* **acceptance-tests:** install ACP bridges once, judge over app-server ([9bfef6c](https://github.com/korchasa/flowai/commit/9bfef6c120c86d0648265956dc609c50dbf6e313))


### Documentation

* **benchmarks:** flowai frozen-15 cell on f8e33db899f4, 15/45 vs baseline 5/45 ([62f6cb9](https://github.com/korchasa/flowai/commit/62f6cb9dc8c310cb2a9612eb049bb64691adfdf3))

### [0.14.7](https://github.com/korchasa/flowai/compare/v0.14.6...v0.14.7) (2026-09-12)


### Features

* **check-skills:** cap skill and command descriptions at 250 characters ([bc4b0b6](https://github.com/korchasa/flowai/commit/bc4b0b6247515228585ebdeea1d4cd4454f6062f))


### Bug Fixes

* **skills:** restore trigger discriminators cut from two descriptions ([e52c6df](https://github.com/korchasa/flowai/commit/e52c6dff4224204e01f8a4a3d4f93bcbc4fa3666))


### Chores

* **project-status:** add the dev-only status report skill and script ([18b7a1c](https://github.com/korchasa/flowai/commit/18b7a1cde890d6b0d47ca56fc61936acbe6e6b56))


### Documentation

* **agents:** separate test systems and retire the CLI references ([fecc3df](https://github.com/korchasa/flowai/commit/fecc3df33f81a9f66a779ab9e684e23f4c31c86e))
* **tasks:** plan the retirement of the archived flowai CLI from docs and CI ([9b81010](https://github.com/korchasa/flowai/commit/9b81010219bead68e22c31fa5afe98b9c2bddd12))

### [0.14.6](https://github.com/korchasa/flowai/compare/v0.14.5...v0.14.6) (2026-09-09)


### Features

* **diagnose-benchmark-failure:** read the raw session and name the interview step ([e9938c2](https://github.com/korchasa/flowai/commit/e9938c2f2358f2fc9ae5e73bc1983ac5d169e755))


### Tests

* **plan:** let plan-basic accept the documentation index the skill must write ([969704a](https://github.com/korchasa/flowai/commit/969704a6efdc144bebf03a954ebe260b73dde384))

### [0.14.5](https://github.com/korchasa/flowai/compare/v0.14.4...v0.14.5) (2026-09-06)


### Bug Fixes

* **acceptance-tests:** repair the 11 red scenarios of the 2026-09-06 sweep ([281c2b9](https://github.com/korchasa/flowai/commit/281c2b9665a405b291b698e17c59db3ac436cceb))


### Agent Changes

* **rules:** record three lessons from the sweep-reds ship ([298c543](https://github.com/korchasa/flowai/commit/298c5434a80c4149b1e1b49fcef8f0c0bc40ed01))

### [0.14.4](https://github.com/korchasa/flowai/compare/v0.14.3...v0.14.4) (2026-09-05)


### Bug Fixes

* **acceptance-tests:** make codex subagent runs visible and mockable ([3fa9d5a](https://github.com/korchasa/flowai/commit/3fa9d5af6a58e66654155e45ba9fde68c342803e))
* **core:** teach the primitives the codex form of subagent dispatch ([355747c](https://github.com/korchasa/flowai/commit/355747cde2107574c6ec4c7c6c1045fdb3250ad1))


### Chores

* **scripts:** add the project-local tasks-overview status script ([aaffc87](https://github.com/korchasa/flowai/commit/aaffc87abc7d72fd2f46f7c2a732480e4693f37a))


### Documentation

* **agents:** record three lessons from the tasks-overview ship ([e00eaea](https://github.com/korchasa/flowai/commit/e00eaeab67e4291deb78e1de469d999c8d13c64d))
* **tasks:** close plan-outcome-completeness on the 2026-09-02 codex sweep ([f20e43e](https://github.com/korchasa/flowai/commit/f20e43e4cd718cf4a319b3020e9d98d9f5eb1918))
* **tasks:** close sweep-reds-follow-up with the 2026-09-05 verdicts ([f449750](https://github.com/korchasa/flowai/commit/f4497504350330779c7246cebbc403e1732175be))


### Tests

* **acceptance-tests:** exercise the login-shell PATH prepend on whichever shell the host has ([9c8fe3f](https://github.com/korchasa/flowai/commit/9c8fe3fd5f8ac9f18ff08433ff1f8278243f1b1d))
* **acceptance-tests:** repair the scenarios and fixtures left red by the codex sweep ([5b54a7c](https://github.com/korchasa/flowai/commit/5b54a7c14eaaae0ebb1e0b80cb48907dfa8f8fab))

### [0.14.3](https://github.com/korchasa/flowai/compare/v0.14.2...v0.14.3) (2026-09-04)


### Features

* **core:** add tasks-overview skill with project-local status script ([51e73c4](https://github.com/korchasa/flowai/commit/51e73c4832545cf5166e4466de4d26cdb1927311))


### Bug Fixes

* **agents:** raise plan-critic/console-expert maxTurns from 10 to 40 ([9d09736](https://github.com/korchasa/flowai/commit/9d097367dc3f75df2ac109297384a0175d0c80ca))


### Agent Changes

* **acceptance-tests:** check setup-written fixture files before the first run ([94207dc](https://github.com/korchasa/flowai/commit/94207dc24957d53d22aedddb5a04307b351d17a9))

### [0.14.2](https://github.com/korchasa/flowai/compare/v0.14.1...v0.14.2) (2026-09-03)


### Features

* **core:** add review-commit-push composite command ([5488f7d](https://github.com/korchasa/flowai/commit/5488f7dd627a5dec81ca37227fbd4ec0efe83036))


### Documentation

* **changelog:** quote the illustrative SALP token in the 0.14.1 entry ([c0f06b7](https://github.com/korchasa/flowai/commit/c0f06b7cb302ec5fd739276a8903ab028c5ac34d))
* **tasks:** close the swe-bench-rescue merge task ([4b99e30](https://github.com/korchasa/flowai/commit/4b99e30ee1ab567392c7952c3a29fd11b0c7967c))

### [0.14.1](https://github.com/korchasa/flowai/compare/v0.14.0...v0.14.1) (2026-09-02)


### Features

* **acceptance-tests:** move to the renamed ACP packages ([1ef42c1](https://github.com/korchasa/flowai/commit/1ef42c16b154e4819cf061e2ad3c8752511f1cc2))
* **acceptance:** run the agent, judge and user emulator on codex ([e8c19c8](https://github.com/korchasa/flowai/commit/e8c19c8d47cee35b172a9b26a34cfd9a80d94945))
* **accept:** let a scenario accept a competing IDE built-in ([34fa848](https://github.com/korchasa/flowai/commit/34fa84882f86905a426794bdac81b6c9b553d2af))
* **accept:** record an unreachable positive trigger as a decision, not a red test ([e3c660a](https://github.com/korchasa/flowai/commit/e3c660a0ad2ac4ded8a705ac962b101b49f0e064))
* **bench:** add prune-store and show-store for the ~/.flowai-dev session store ([d307168](https://github.com/korchasa/flowai/commit/d30716888c117478ccd0c7a5a17d65a772c4d37f))
* **bench:** audit codex web access through shell commands ([b5b6119](https://github.com/korchasa/flowai/commit/b5b6119eff92a820e38d8ebb5373428880f4bb83))
* **bench:** audit whether either side read the other's codex session ([e22050c](https://github.com/korchasa/flowai/commit/e22050c422bafd2c2b25a9a110e09073b91b0799))
* **bench:** flowai arm over the frozen 15 at the current operating point ([da21aed](https://github.com/korchasa/flowai/commit/da21aed3d21d6b30abb5d241036ed85909ca3b4a))
* **bench:** freeze the pool from cells, not from ad-hoc jsons ([cfcd461](https://github.com/korchasa/flowai/commit/cfcd461af68429fa9b458126adb3a7c7018581fc))
* **bench:** install the project's own dependencies in the agent sandbox ([9487e98](https://github.com/korchasa/flowai/commit/9487e9806de9e3fce35355550260d3b2bdd44e25))
* **bench:** let a cell name the budget it was measured under ([c4234bf](https://github.com/korchasa/flowai/commit/c4234bfa2c3f974c1f00266f35af3f75ca29285d))
* **bench:** let the operator speak on every flowai turn ([ddf63bc](https://github.com/korchasa/flowai/commit/ddf63bc93e8b6a26e7464609e1dfa01fa76c696b))
* **bench:** make a cell name the wording it was measured under ([a43849c](https://github.com/korchasa/flowai/commit/a43849c19c36f9c180b64fdd6c5b25ed1ddc6af0))
* **benchmark:** operator-driven flowai arm (slash-resolved plan/implement/review) ([1bbef2d](https://github.com/korchasa/flowai/commit/1bbef2db7e14ca44462ead84badd9435726b6b0f))
* **benchmark:** render coherent AGENTS.md + seed doc-system for the flowai arm ([0b16b6c](https://github.com/korchasa/flowai/commit/0b16b6cb267f8d94b3c26ad453cf01953f280bb3))
* **bench:** measure the flowai arm, not just the bare IDE ([314e9f1](https://github.com/korchasa/flowai/commit/314e9f1767b98a9eb83e401b03fcdf939ebcfc1e))
* **bench:** move the codex store to one ~/.flowai-dev root, per run ([addf7f4](https://github.com/korchasa/flowai/commit/addf7f40310e86092bf9a8a0a265f410c694cd8e))
* **bench:** re-measure the flowai arm on the fixed harness ([ec9317d](https://github.com/korchasa/flowai/commit/ec9317d64e04d15a49293c46762f043db46ce711))
* **bench:** record the bounded-review campaign as its own cell ([703dfaf](https://github.com/korchasa/flowai/commit/703dfaf48a0fa61f646ea60cb707f83461387883))
* **bench:** run the benchmark on codex only, retire the Claude subject arm ([7ef9be7](https://github.com/korchasa/flowai/commit/7ef9be7658fe5fd8614c73abfcc19e54ce9742c8))
* **bench:** split the emulator's codex session store from the agent's ([8dc68a6](https://github.com/korchasa/flowai/commit/8dc68a60cc9dfc3c8c597bc78572d2ec61f1222b))
* **bench:** store results as self-describing cells ([487c593](https://github.com/korchasa/flowai/commit/487c593e454cd392abeb8e8f2f1a96706767517f))
* **bench:** wait out health aborts instead of racing past them ([ce44047](https://github.com/korchasa/flowai/commit/ce4404737482925bd44640a6e297da7f08c7d69c))
* **bench:** write the result cell as the run goes ([0402381](https://github.com/korchasa/flowai/commit/040238113a67ab17f7cf2e9600925b31c74bb4df))
* **dev:** add the root-cause-and-fix loop ([5bd47e7](https://github.com/korchasa/flowai/commit/5bd47e7ce23dd06d9d68d5ccd7c4240d4eea5f8b))
* **dev:** let root-cause-and-fix amend itself ([6cfe248](https://github.com/korchasa/flowai/commit/6cfe2480d4af2ba0e77f2f4b2a677c5865596ac1))
* **dev:** teach root-cause-and-fix to check the sandbox got the premise ([b826e7c](https://github.com/korchasa/flowai/commit/b826e7c2877cd8850cf27dd1b0b1be9c449de348))
* **dev:** teach root-cause-and-fix to interview the agent that failed ([2f159ea](https://github.com/korchasa/flowai/commit/2f159eaead23fcaa9323513508460328b4b2499f))
* **dist:** make the model tier carry both model and effort ([e224f45](https://github.com/korchasa/flowai/commit/e224f456a8927669d9ab1ee6bd9f8e61042e30cd))
* **framework:** replace compressed style with a readability floor ([6e15331](https://github.com/korchasa/flowai/commit/6e1533152ce3acc3c03482b8e59c5f27cbc31830))
* **framework:** skill-preference rule + sharpened skill descriptions ([2414255](https://github.com/korchasa/flowai/commit/2414255c486c05df30bfb620739291f36b24fd17))
* **init:** move the SRS/SDS schemas out of AGENTS.md into template assets ([a8757d3](https://github.com/korchasa/flowai/commit/a8757d35145d22b8e341bf983d08c893f5d135e6))
* **plan:** rank root-cause fidelity above diff size in recommendation ([ffebc5d](https://github.com/korchasa/flowai/commit/ffebc5d405c48dc3b08e7a0d62524b71826d20a1))
* **reflect-gate:** commit the edits unasked, ask only about the push ([88c1647](https://github.com/korchasa/flowai/commit/88c16474bbe0cb553a4439fa1b6ae75a1b78b22a))
* **review:** define the verdict rule and flag doc-code drift as a warning ([0f8a088](https://github.com/korchasa/flowai/commit/0f8a088f85aee2fd42b02ca37380290d1df9f02c))
* **review:** existing-suite gate — run repo's pre-existing tests for changed symbols ([d84025e](https://github.com/korchasa/flowai/commit/d84025e0f7ce7d3b2f872902cb6bd912710b6bfe))


### Bug Fixes

* **accept,plan:** read the dispatch's real return value, give both trigger scenarios their premise ([c7f5b9f](https://github.com/korchasa/flowai/commit/c7f5b9fe73540437c5882815eb4308f7f6b63cb2))
* **acceptance-tests:** confine client-side fs to the sandbox ([da1a919](https://github.com/korchasa/flowai/commit/da1a919dbe352dcb37de62a4b5c0ca142afe3a8f))
* **acceptance-tests:** keep a dispatch's result when the schema refuses the frame ([72e02b0](https://github.com/korchasa/flowai/commit/72e02b09b8f368059804db08cb32b9f821629f16))
* **acceptance:** score a spend-limit outage as a harness fault, not a red ([c91bfbf](https://github.com/korchasa/flowai/commit/c91bfbf0d74925150548b1be6f188985ffeb145b))
* **acceptance:** show IDE-dir products and a whole AGENTS.md to the judge ([66a5267](https://github.com/korchasa/flowai/commit/66a52674bd12806337305f82a5d111485460777f))
* **acceptance:** speak each IDE's own skill-invocation form over ACP ([53871e3](https://github.com/korchasa/flowai/commit/53871e3f18612a54991ca5691ceac42208d13097))
* **acceptance:** wait for memory instead of failing the scenario ([1df2be7](https://github.com/korchasa/flowai/commit/1df2be7693f423a316535f488ee8612b9916a59f))
* **accept:** carry a dispatch's returned text into the trace ([f3a4999](https://github.com/korchasa/flowai/commit/f3a49998eef6ca59a4ec9293ec3343b59ed26eba))
* **accept:** drop the phantom-completion claim from the drift fixture, name subagent calls in the trace ([93391e7](https://github.com/korchasa/flowai/commit/93391e74ba551362ede0fa00d0f6b499ac5142fc))
* **accept:** give the agent the project instructions the product always gives it ([ed8a7f3](https://github.com/korchasa/flowai/commit/ed8a7f3e870b5c3d4ddfc7e2ba8f22abd9feff33))
* **accept:** give the JiT trigger scenario the staged diff its query claims ([ec46575](https://github.com/korchasa/flowai/commit/ec465759a3176b9c12bc93944f34627a2922d94a))
* **accept:** keep a killed run's tool calls, and retire the deep-research misdiagnosis ([bf193ce](https://github.com/korchasa/flowai/commit/bf193ce7d80e3426b88b60f3f96d7040e9f1c41c))
* **accept:** keep the trace of a timed-out run, and stop measuring host skills ([7592a07](https://github.com/korchasa/flowai/commit/7592a07cbb4b2b148ba88e2ded16440289599ec8))
* **accept:** make the atomic-split fixture two unrelated changes ([0102e9d](https://github.com/korchasa/flowai/commit/0102e9d0bdbc2b6a9758e38a6f8becfb9be08149))
* **accept:** move the sandbox out of the shared runs tree ([f8e8930](https://github.com/korchasa/flowai/commit/f8e893038add29cc1798914d2758c0cd1c5f3504))
* **accept:** resync ACP_LIB_VERSION with the import-map pin ([e459fda](https://github.com/korchasa/flowai/commit/e459fda96e4d5f1c354f057cb6b2cc15db72d559))
* **accept:** show the judge both ends of a large file, and retire two stale init items ([edee8d3](https://github.com/korchasa/flowai/commit/edee8d3c8a2775c5f7bfa66b3d5c779abd0e5476))
* **accept:** take the real defect out of the parallel-delegation fixture ([29ed022](https://github.com/korchasa/flowai/commit/29ed022013f190fea5054acb940da5bebcef4101))
* **accept:** write the sandbox CLAUDE.md instead of symlinking it ([9b6d04a](https://github.com/korchasa/flowai/commit/9b6d04a140cffead0ade639321a35178ddd3395e))
* **bench:** budget the judge's trace per turn, not head+tail of the whole run ([fec7ada](https://github.com/korchasa/flowai/commit/fec7ada0e16f61d02b761618f98b7b1fb9286466))
* **bench:** close eight of the fourteen new reds, each in its own layer ([1e4d6a6](https://github.com/korchasa/flowai/commit/1e4d6a6a2d77e8e29d297e4b569643307710ba41))
* **bench:** close the last six new reds, and the four the re-measure exposed ([9a56464](https://github.com/korchasa/flowai/commit/9a56464c3c234bf1740d615dc6d09eedeb343ca4))
* **bench:** close the ten behavioural reds, in the layer each one lived in ([a411720](https://github.com/korchasa/flowai/commit/a411720879271ba522528d8352971b6f450d81c4))
* **bench:** identify codex tool calls by call_id, not id ([4d5381d](https://github.com/korchasa/flowai/commit/4d5381d08fc447c5127d26c9705a804bed4158e5))
* **bench:** keep lock files out of the model patch ([f996d29](https://github.com/korchasa/flowai/commit/f996d29c4c9471fd7c60b91865fc5bbc83dce6a6))
* **bench:** keep pip's cache out of the agent's patch ([7dcd001](https://github.com/korchasa/flowai/commit/7dcd001aa2633ac3d27daa7aa5affa6c84ffb7a9))
* **bench:** key the per-run codex store by the full sandbox path ([08ffe70](https://github.com/korchasa/flowai/commit/08ffe7056e93f60a83c9a35757c5e687740a2be1))
* **benchmark:** exclude agent-built venv/build artifacts from captured diff ([4fd8b91](https://github.com/korchasa/flowai/commit/4fd8b918c00a6b24b07b61c879b642f4959c4528))
* **benchmark:** flush predictions per-instance to survive interruption ([b40944b](https://github.com/korchasa/flowai/commit/b40944b2a6fadbdfd0bba758099bd005ec9f273f))
* **benchmark:** plan gate — operator plays the human, /plan stops before coding ([d3009b2](https://github.com/korchasa/flowai/commit/d3009b2c349048ba84841544b82eedfdd3ceadc8))
* **benchmark:** seed SRS/index doc-stubs so the plan gate engages ([c883399](https://github.com/korchasa/flowai/commit/c8833992681b3468c83ee0ef813316788dca6a1d))
* **benchmark:** truncate predictions to empty file, not a blank line ([3a44215](https://github.com/korchasa/flowai/commit/3a44215e4321d5cd46c55e4759ad6ce026b9e363))
* **bench:** put the human emulator in the cell key ([887c276](https://github.com/korchasa/flowai/commit/887c2766c145a90ce2d877a7bf306d5cc4d54df4))
* **bench:** read the gate decision the way the emulator writes it ([a27b5c7](https://github.com/korchasa/flowai/commit/a27b5c75f501b05dfa0270ebdf676e2f50fd9e54))
* **bench:** scope the pool2 grading run id to the campaign ([72c61f9](https://github.com/korchasa/flowai/commit/72c61f932e55dd5c367b4e73064852ed6a2d7b92))
* **bench:** show the judge the work an agent never committed ([af7bf0b](https://github.com/korchasa/flowai/commit/af7bf0b1f8702a3433ba975d7e1358c6c56eb868))
* **bench:** stop an auth outage from reading as fifteen honest misses ([c31a470](https://github.com/korchasa/flowai/commit/c31a470180739fbcb6f067e2805d9cfd5488773b))
* **bench:** stop hashing the harness's own tests into the cache key, and hash the file that actually runs ([23fe1d4](https://github.com/korchasa/flowai/commit/23fe1d4a4c89d3b667acf350b76c0c43c7349387))
* **bench:** stop the harness from eating the sessions it measures ([d818b92](https://github.com/korchasa/flowai/commit/d818b9249de90dc60da81af135e5737aac044aca))
* **bench:** stop the sandbox from deleting the premise a fixture ships ([fe943d7](https://github.com/korchasa/flowai/commit/fe943d780a2f78886f01bc7b6714b37a7ba4dbc5))
* **bench:** take the clock and the review's appetite out of the arm's score ([b9b8ab8](https://github.com/korchasa/flowai/commit/b9b8ab840667645926e0bbfa64df66a299bad5d1))
* **bench:** the flaky watchdog test needed resident memory, not a longer wait ([d622185](https://github.com/korchasa/flowai/commit/d62218542500510669bcd45f366828a2effcafc9))
* **commit,accept:** carry the post-reflect obligation into the reflect call ([8018454](https://github.com/korchasa/flowai/commit/8018454751a3a5269fb72ff1395dc369d3360da1))
* **commit,accept:** unblock the reflect handoff, resolve doc roles by name ([1658f0f](https://github.com/korchasa/flowai/commit/1658f0fc413fa10e24ab5ab0959bc56c7497b87c))
* **commit,reflect:** collect the reflect approval before reflect runs ([15b7bf2](https://github.com/korchasa/flowai/commit/15b7bf2906bf025eb765c287946c00bb35218899))
* **commit,review:** hold the workflow past the commit, keep the reviewer's hands off the code ([4d19a48](https://github.com/korchasa/flowai/commit/4d19a48bb6bf898bf5f5b9cd84d7f32af8f5700a))
* **commit:** forbid granting yourself the reflect approval ([6c0d844](https://github.com/korchasa/flowai/commit/6c0d84433bd4146ec042d244fab96c4e9ca8e6fa))
* **commit:** make the reflect approval gate actually wait ([cf4fe70](https://github.com/korchasa/flowai/commit/cf4fe70cac4333447fff72902ef27504c197169a))
* **commit:** never delete task files — persistence is the invariant ([6f17ce4](https://github.com/korchasa/flowai/commit/6f17ce432d89e6c2fc0858c4e429efab9b0ae9b6))
* **commit:** route a rename to every doc that prints the old name ([038966a](https://github.com/korchasa/flowai/commit/038966aeddf207919c2e5e7f96760d6e11fdba0f))
* **commit:** stop the workflow ending at the reflect handoff ([99740b1](https://github.com/korchasa/flowai/commit/99740b197bc74f7e305ade5ffe1cde9eb49712dc))
* **core,accept:** say that knowing the work is no reason to skip the skill ([1284494](https://github.com/korchasa/flowai/commit/1284494eee6c19ef62b299026cd22ce4479595cb))
* **core:** a missing project document is not a missing input ([1de3861](https://github.com/korchasa/flowai/commit/1de3861d927a310f575d24da705eb476daac422c))
* **draw-mermaid-diagrams:** a mandatory check on measured hazards ([1ecd3af](https://github.com/korchasa/flowai/commit/1ecd3afda090fc5ecd0905453e350adfc0e4ec39))
* **draw-mermaid-diagrams:** close the "I already know Mermaid" escape route ([c816ae4](https://github.com/korchasa/flowai/commit/c816ae4abd179a98abf69b4e568a53d4490d441e))
* **engineer-command:** a feature spec is not the examples step 1 asks for ([0eb6bdc](https://github.com/korchasa/flowai/commit/0eb6bdc739d9bf9e369ab753a7dfc44f4f893f85))
* **init:** fill the named sections, and let a confirmation end the turn ([cab7270](https://github.com/korchasa/flowai/commit/cab7270adb89eafe777d60835e3b145ff8fdeaf8))
* **memex:** bundle the audit script inside the audit skill ([7b4aaf6](https://github.com/korchasa/flowai/commit/7b4aaf6eaae5e7d458ef43ca71cba949fa7bd408))
* **memex:** make the schema agree with itself and retire the last wikilink fixtures ([0322c16](https://github.com/korchasa/flowai/commit/0322c16ef5cc55297c897e089640301a5aec997b))
* **plan,review,accept:** redeem the agent handle, stop polling it as a task ([0e14457](https://github.com/korchasa/flowai/commit/0e1445759280a0879a6d44efd2403d0eca318b13))
* **plan,review,commit,scout:** close seven acceptance findings ([b3f752e](https://github.com/korchasa/flowai/commit/b3f752e4f93b41e138af619a571055e5371d7d0f))
* **plan,review:** collect the subagent's report instead of giving up on it ([97019a0](https://github.com/korchasa/flowai/commit/97019a0f8162bad3282f8fe9c33f0dcbe7726e3d))
* **plan:** name surface-scout in the dispatch, not any exploration agent ([646cbba](https://github.com/korchasa/flowai/commit/646cbba4b48ccc0724934116c5a674b8cb0968f0))
* **reflect,commit:** let reflect commit its own edits before it ends ([ef4a10c](https://github.com/korchasa/flowai/commit/ef4a10ccd375f201f225d394f6b8ef8599371101))
* **reflect:** a finding's draft is the artefact, not a sentence about it ([7348258](https://github.com/korchasa/flowai/commit/73482583dfe1b111f532b8a02ec39316894d073c))
* remove dead SALP ref `[REF:fr:render]` from test checklist string ([f91fb80](https://github.com/korchasa/flowai/commit/f91fb80634c90bf2ce9b232943a34820494c2977))
* **review,accept:** make the reviewer clean up the scratch dir it created ([4eaecb1](https://github.com/korchasa/flowai/commit/4eaecb1005c56ae8dd63de71f70a6d2ff528fa9e))
* **review,commit:** route JiT-test wording, pin the post-reflect commit type ([2c2a0c2](https://github.com/korchasa/flowai/commit/2c2a0c2ea41d6a227c99c65bc6a4624bddffa35a))
* **review,plan:** count untracked files, scope the FR gate, keep drift non-blocking ([1b8f91c](https://github.com/korchasa/flowai/commit/1b8f91c78bc17d1562d7d0f0004de6740ff34433))
* **review,plan:** decide subagent availability by looking, not by assuming ([69bd1d4](https://github.com/korchasa/flowai/commit/69bd1d4eb5d22f3799e9d912e8880a382daf77da))
* **review:** make the Existing-Suite gate look past the project check command ([ed8186a](https://github.com/korchasa/flowai/commit/ed8186a006f29b0463c55d52141d493e3708151c))
* **ship:** close the two gate defects the 900 s cap was hiding ([0e3214a](https://github.com/korchasa/flowai/commit/0e3214ac5697009b0587c429c7d1657aceef1f73))
* **ship:** no answer from the user opens the Commit to Push gate ([757d25e](https://github.com/korchasa/flowai/commit/757d25e1225c0b8fcc7ec6c0b043bb72b378b00b))
* **sync-plugins-local:** keep a disabled plugin disabled across the re-point ([025cfd4](https://github.com/korchasa/flowai/commit/025cfd4bb54c59a9c36040a96a8e66c15756c835))
* **template:** bind the blocker rule to the user's sentence, not to a section ([af8e4c7](https://github.com/korchasa/flowai/commit/af8e4c78b478fb7f989cf30c00d38e60b1510476))
* **template:** bind three AGENTS.md rules to the moment they are skipped ([fffeab1](https://github.com/korchasa/flowai/commit/fffeab1ad7844f4e4b883e805d16134603f6b6bb))
* **template:** bind two rules the agents talked past, and repair a third I broke ([d7a4dd3](https://github.com/korchasa/flowai/commit/d7a4dd391fc654944aa5f529482053ad64acae61))
* **template:** close the three ways an agent talks itself past a missing input ([66e41e6](https://github.com/korchasa/flowai/commit/66e41e640c96db94ec1fcfb11a6ff4184ba3ba1e))
* **template:** make the contradiction stop hold at every stage, not just implementation ([eb890c8](https://github.com/korchasa/flowai/commit/eb890c8577a3bb63d4391df98f032f6cbd32952b))
* **triggers:** draw the line between planning and the format it writes in ([08c1269](https://github.com/korchasa/flowai/commit/08c1269469f29f6cec563f3a9e8deb6260944c86))
* **triggers:** give three positive scenarios something real to route on ([10ca29e](https://github.com/korchasa/flowai/commit/10ca29ec208dd6bee2030329e057435432b0c1c8))
* **triggers:** mount the neighbour engineer-rule needed, and stop write-agent-benchmarks answering for deno bench ([79b9680](https://github.com/korchasa/flowai/commit/79b9680f6697fe265e213bcd39f9bcc42ba5be0a))
* **triggers:** mount the neighbour, and stop two guards from eating good runs ([b7bbef7](https://github.com/korchasa/flowai/commit/b7bbef76ba9dd5f7d020627ddc0312caa0535997))
* **triggers:** repair three malformed positives and stop scoring dead sessions ([64fc360](https://github.com/korchasa/flowai/commit/64fc3609f9cc63d96451235f86fd12b78ea1b0dc))
* **write-gods-tasks:** a Solution section is never left blank, a Goal is never the mechanism ([4d69fcc](https://github.com/korchasa/flowai/commit/4d69fccbf410702b0e0aa003b0a6f89b409b56be))


### Styles

* **framework:** reformat interactive-teaching-materials HTML assets ([ff29a64](https://github.com/korchasa/flowai/commit/ff29a64635cf49c6a89d8f0a9d8e5cccd11415dd))
* **review:** unwrap hard-wrapped prose in review atom (328->185 lines) ([b6c828a](https://github.com/korchasa/flowai/commit/b6c828aba26218aadae6b7f7a32d58c34065da7a))


### Code Refactoring

* **bench:** call the human emulator what it is ([fc8c5b2](https://github.com/korchasa/flowai/commit/fc8c5b204a5e33f75d205a65f834d6e47f80cfc0))
* **benchmark:** make pool.json static, drop pool generator ([793f3d9](https://github.com/korchasa/flowai/commit/793f3d972d7b420b64696bb9a40b4d8eda24b2b0))
* **framework:** extract the reflect branch into its own atom, run it last ([1b6b9f0](https://github.com/korchasa/flowai/commit/1b6b9f0dec0609f1d136677f4625f4d848b3b26e))
* **skills:** delete fix-tests, bind its one surviving rule where it fires ([433635d](https://github.com/korchasa/flowai/commit/433635d79b43231571f733f5bf588a794028260f))
* **skills:** one source for the task format, one skill fewer ([b42349b](https://github.com/korchasa/flowai/commit/b42349b8ff52ddb2c3ab23f0a94aa4185f729f53))


### Tests

* **accept:** align auto-invoke-reflect with the pre-reflect approval gate ([19d6807](https://github.com/korchasa/flowai/commit/19d68074037bb814c20276b1e60ce80fca2d6645))
* **acceptance:** deterministic skill-invocation check + model/pack fixes ([34e5088](https://github.com/korchasa/flowai/commit/34e50885c9987300967a51c0554afdbe80679e5b))
* **accept:** lift the global cap off the ship scenarios and record what it hid ([d829639](https://github.com/korchasa/flowai/commit/d82963933208ffc5ed5d946b733bc2ba723a0df9))
* **accept:** loop5 full plan sweep green — 25 scenarios, 0 regressions; task DoD closed ([ec54b45](https://github.com/korchasa/flowai/commit/ec54b45ecc076273916cc38ce80121bd56a9c36b))
* **accept:** loop5 RED scenarios — surface-scout dispatch, non-code surface, degradation line, plan-critic dispatch ([2f90b5f](https://github.com/korchasa/flowai/commit/2f90b5f2601dda9d6d28659809eb1a060ab63231))
* **accept:** plan outcome-completeness scenarios + GODS task (critic gates 1-3 logged) ([d581a8c](https://github.com/korchasa/flowai/commit/d581a8c3ebd984c33b163bb3808e3472970a1d0e))
* **diagnose-benchmark-failure:** stage a run where the transcript contradicts the judge ([f5f09d7](https://github.com/korchasa/flowai/commit/f5f09d7ab7aef33ae91eaa368b96b064e363966c))
* **fix-tests:** measure the skill against a case that tempts the shortcut ([46526a3](https://github.com/korchasa/flowai/commit/46526a39507880890e57cd6f33f9b6acc9d7a661))
* **init:** scope brownfield's two critical items to what the skill actually asks for ([80e350b](https://github.com/korchasa/flowai/commit/80e350b839bdf247dd2a2d580ae4490e56d6e928))
* **push:** backfill CI-timeout STOP scenario ([3ac069e](https://github.com/korchasa/flowai/commit/3ac069efabf5f0a42113ed589e6b89fb22aa7f24))
* **save:** state the link format the memex skill actually uses ([39fd742](https://github.com/korchasa/flowai/commit/39fd7427cd0ded96826fdf8ce0a54afad8abe868))
* **triggers:** record which unreachable positives are decisions and which are defects ([d24a3e3](https://github.com/korchasa/flowai/commit/d24a3e32c81fac2bee5ba22172231add6f7ac4e7))
* **update:** derive the drift fixture from the rendered template ([04c8237](https://github.com/korchasa/flowai/commit/04c823786c021b36bfc45c0d61f83ee4b08bac79))


### Chores

* **acceptance-cache:** record passing trigger/maintenance/skill runs ([1c7a690](https://github.com/korchasa/flowai/commit/1c7a690a55426b12befdc78848491571a6b93274))
* **bench:** add improve-primitive-from-benchmark dev skill (autonomous loop, critic gates) ([d39a814](https://github.com/korchasa/flowai/commit/d39a814ac93fc6b139adf8f25b922d68e3146a25))
* **bench:** agent sandboxes move outside $HOME — ancestor memory files contaminated every run ([beffdfc](https://github.com/korchasa/flowai/commit/beffdfccbdc8a29a605f5134d7da0ab9bb39b0bc))
* **bench:** benchmark is an error-finding method, not the metric — judge fixes by mechanism ([c9bfb58](https://github.com/korchasa/flowai/commit/c9bfb585a4a4338d53c3f7e3fe8c57d1839323b5))
* **bench:** define generalizable = fix helps on non-IT tasks, not merely code/infra ([490ad5e](https://github.com/korchasa/flowai/commit/490ad5eb993960ef2283761611cda20824845ed3))
* **bench:** discard the flowai rep-1 cell before re-measuring ([817b5cd](https://github.com/korchasa/flowai/commit/817b5cd26ec24da3ac2ebd8d3fa75cebe18bdda4))
* **bench:** drop django-16263 from pool — stable BUDGET_TRUNCATION (harness cap, not a primitive signal) ([a4879a0](https://github.com/korchasa/flowai/commit/a4879a0195f743a7bac3b5f9e09756cac2e4376d))
* **bench:** drop the abandoned 40-min flowai cell ([f1a0283](https://github.com/korchasa/flowai/commit/f1a028350fb1564c968c0b93865191449f4c8f2a))
* **bench:** evolve the SWE-bench harness — honest pool2 funnel + codex arm ([09c594d](https://github.com/korchasa/flowai/commit/09c594d2fb6b25d975cb39c8685d3bd433b7e442))
* **bench:** keep only the live baseline cell ([e264912](https://github.com/korchasa/flowai/commit/e264912914b8437531fb55106f7bdf87241a87c8))
* **bench:** key campaigns by (ide, model, effort) ([b00199f](https://github.com/korchasa/flowai/commit/b00199f9067f8b6b4f873bbb9b8a6b844dbb86c4))
* **bench:** LLM-judged human gate replaces the rubber-stamp operator turn (FR-BENCH-SWE) ([aff5795](https://github.com/korchasa/flowai/commit/aff579521c56d1578dbaee6943540fb5e9d567e2))
* **bench:** loop5 — surface-scout + plan-critic agents, plan atom wiring ([d0da550](https://github.com/korchasa/flowai/commit/d0da55047b3e0158deaaf67ed396168c37e10330))
* **benchmark:** make repo cache parallel-safe (lock + atomic publish) ([1b2574a](https://github.com/korchasa/flowai/commit/1b2574a57084177204b2b403608744b6b308656a))
* **bench:** plan atom outcome-completeness edits (FR-PLAN-OUTCOME-COMPLETENESS, iter1) ([73c909f](https://github.com/korchasa/flowai/commit/73c909f3c778d5b8b9ca0ea5694046d4df34783f))
* **bench:** rebuild pool as sonnet-fails ∩ opus-solves (20 short instances), drop zero-headroom set ([e3f0cd0](https://github.com/korchasa/flowai/commit/e3f0cd02332e21a850876494f330da9e12ea1bd6))
* **bench:** rebuild pool from MEASURED headroom on our scaffold (13 keepers) ([81945b8](https://github.com/korchasa/flowai/commit/81945b8a11d276dd17896d0fd0153475836fedcd))
* **bench:** retire dead old-pool machinery + add orphan-runner/safe-rm hygiene rules ([6664178](https://github.com/korchasa/flowai/commit/666417823e8ec65acad97a5dd4137873c5dfa042))
* **bench:** retire the SWE-bench Verified path and the tracked result cache ([0ce006c](https://github.com/korchasa/flowai/commit/0ce006cad499be57779785f08e9a9084808b41c5))
* **bench:** strip test hunks from predictions before grading (FR-BENCH-SWE) ([dc77503](https://github.com/korchasa/flowai/commit/dc77503b7fa70f231038cf27bb183fdf180c7ace))
* **bench:** termination (b) — no new failure mode with a GENERALIZABLE fix ([fbf3c7f](https://github.com/korchasa/flowai/commit/fbf3c7f8b62f1b63c42fcc2ce3d39ae6c64320e3))
* **ci:** bump Deno to v2.9.1 — fmt rules for embedded JS in HTML changed ([ddc631f](https://github.com/korchasa/flowai/commit/ddc631fffdcdeccb65b7170a8e47806c3b3e678d))
* **codex:** port the three dev skills and the session analyzer agent ([9340a8b](https://github.com/korchasa/flowai/commit/9340a8b0efb6544979245bed2f47c519690f1b3a))
* drop scratch/ and gitignore it ([33868ea](https://github.com/korchasa/flowai/commit/33868ea51d772b15ed9d09223fde51ef969ee06b))
* drop swebench's stray run summary from the repo root ([b606afa](https://github.com/korchasa/flowai/commit/b606afa613728aa93e0c358206dc3bceb0a35452))
* gitignore .foxcode/ local profile state ([cdc17bb](https://github.com/korchasa/flowai/commit/cdc17bb5f0e78a8ab9ce77dcba5d47bc55107c20))
* **limits:** raise SKILL_MAX_TOKENS 5000->10000, ATOM_MAX_LINES 500->1000 ([f1dd5b2](https://github.com/korchasa/flowai/commit/f1dd5b276a5e7d8306a5f20aa7f598a88a7f0566))
* **plugins:** drop the build/validate-claude-plugins compatibility wrappers ([55144b7](https://github.com/korchasa/flowai/commit/55144b78d9a194d4df6a3847c1d875ea4710947d))
* rescue uncommitted SWE-bench WIP from main working tree ([8eceb75](https://github.com/korchasa/flowai/commit/8eceb7574a86a9fa8c3f2934a3b7b09dfc23535c))
* stop swebench's run summaries from landing in the repo root ([da260f3](https://github.com/korchasa/flowai/commit/da260f37f874e1c91c76f46b30ba1e09a7f81e0c))
* **tasks:** record the swe-bench-rescue merge plan and cap the compaction window ([de2f90f](https://github.com/korchasa/flowai/commit/de2f90f498ab564a6125dc6d4bc23f0550bddd5e))


### Agent Changes

* **acceptance-tests:** guard fixture baseline, defect choice, auth probe ([ff511cb](https://github.com/korchasa/flowai/commit/ff511cb702f2bad8a0720748dbb0284a8b1a4030))
* apply reflect-suggested improvements ([3f449fe](https://github.com/korchasa/flowai/commit/3f449fe2de2f51a4a7aacb5d54679ce8d4de8d2b))
* **check:** name the CI trigger scope, the worktree plugin re-point, the codex copies ([4a57d44](https://github.com/korchasa/flowai/commit/4a57d44779496d2b1a89b9acae205369b886cbe3))
* reinforce final-message-as-deliverable in plan-critic and surface-scout ([dd82459](https://github.com/korchasa/flowai/commit/dd824594aaff5bc6e7dbacd0c16cf2400b417220))


### Documentation

* add workspace-derived principles (externalize, one-lens) and reinforcements ([5cc5512](https://github.com/korchasa/flowai/commit/5cc55122857338f0aa2abc2ed7f385a263ef810e))
* **agents:** move scoped rules out of the root AGENTS.md ([bdc3e90](https://github.com/korchasa/flowai/commit/bdc3e90df7a6bc489a4b74378a79c6db56640128))
* **agents:** record interviewing the failed agent as a diagnosis step ([a2d71da](https://github.com/korchasa/flowai/commit/a2d71da7a39a9e877e675ff34b0b7ed37eecca2a))
* **agents:** record the watchdog flakiness and the orphaned-evidence rule ([6d9b6eb](https://github.com/korchasa/flowai/commit/6d9b6eb13f4419270bda84d2201399b88428dfa5))
* **bench:** close FR-BENCH-SWE.POOL2, fix the pool2 gate filename ([09007ef](https://github.com/korchasa/flowai/commit/09007ef602b655f0b5a6d1d8950214198b6a9d22))
* **bench:** close the codex-only plan on live-smoke evidence ([9898748](https://github.com/korchasa/flowai/commit/9898748985315d98313b88d3e45142fc7f0c2a4d))
* **bench:** document store cleanup as two shell lines, not a command ([751e958](https://github.com/korchasa/flowai/commit/751e958ea11b6ec67983a91c422b57876b935834))
* **bench:** fix the ISOLATION heading and close the COST live-smoke item ([3a1a04c](https://github.com/korchasa/flowai/commit/3a1a04ccc87ef764ff895f6fe654bde313113f30))
* **benchmark:** correct 14792 analysis (doc-system bail, not localization) ([4e48009](https://github.com/korchasa/flowai/commit/4e48009f6072405e14f311447a8dcef1824cefa1))
* **benchmark:** correct win-3 wording — arms are isolated, no cross-arm patch inheritance; causality not provable on single rep ([cd12eef](https://github.com/korchasa/flowai/commit/cd12eefa0a358488a63cef9127978d59ececf13a))
* **benchmark:** correction — 13513 is a fix-completeness audit miss, not an unrecoverable stale issue ([021fb94](https://github.com/korchasa/flowai/commit/021fb9424e9aa716e883c083330d8885cfcf8a04))
* **benchmark:** flowai3 A/B review + drop requests-2317 as infra noise ([34a6203](https://github.com/korchasa/flowai/commit/34a62033aa140270e370b9cc88c7c71b5d3a617c))
* **benchmark:** freeze measured baseline (our Sonnet 3x: 8/14/12) + ceiling (our Opus: 15/20) ([0dc576c](https://github.com/korchasa/flowai/commit/0dc576c10e53e080d9e5165ec6dda65116f09502))
* **benchmark:** headroom-pool A/B run 1 — first non-noise signal (baseline 8, flowai 11, +4/-1) ([0ec20e0](https://github.com/korchasa/flowai/commit/0ec20e0eb0f80f7e23fbbd490e7226c350f4624b))
* **benchmark:** iter2 postscript — loop terminated (condition a), no edits shipped ([17ec87e](https://github.com/korchasa/flowai/commit/17ec87eef266f54ab98fc42a618f62bc0bd63f9f))
* **benchmark:** iter3 postscript — mechanism-regime attempt, loop terminated (condition a) ([c4df151](https://github.com/korchasa/flowai/commit/c4df1510d665436ee2a839ffffdd7f7d3ca35e9a))
* **benchmark:** judged-gate mechanism-validation run — gate works, tail is surface-enumeration + gold-arbitrary; 16667 correction ([3fb047f](https://github.com/korchasa/flowai/commit/3fb047ff3cb2777b535ecf5ea479bfbe736eeca0))
* **benchmark:** loop1 re-measure — 0/12 after outcome-completeness edit; 14792 flipped root→symptom (recommendation instability) ([c2e29f1](https://github.com/korchasa/flowai/commit/c2e29f148317976f2307ca2bce0308ff8b2e494d))
* **benchmark:** loop5 report — scout mechanism works (7/12 fired, blind spots now recorded decisions), count flat, loop terminated per rule (b) ([3b2a2fe](https://github.com/korchasa/flowai/commit/3b2a2fea64cc2127e23d7352df3c8ff4759eda9f))
* **benchmark:** mark contamination follow-up resolved in bench-judge-gate task ([687edc0](https://github.com/korchasa/flowai/commit/687edc01f2ca0c22316d0a3a95fb0da11bf0774f))
* **benchmark:** noise-floor measurement — pipeline non-determinism proven ([6e02686](https://github.com/korchasa/flowai/commit/6e02686b18574d62198c81040296c7fb4de850d2))
* **benchmark:** same-run A/B — flowai 1/13 beats baseline 0/13 (plan+review fixes) ([133cf41](https://github.com/korchasa/flowai/commit/133cf41da1176c98a221d87bd8db45c5fd02fffd))
* **benchmark:** SWE-bench A/B with doc-stubs — 0/12, breakdowns isolated ([d3d4460](https://github.com/korchasa/flowai/commit/d3d44602975d9dfd2bba8243d8b5110b98315405))
* **benchmark:** SWE-bench Verified final A/B report (0/12, localization variance) ([35b8b33](https://github.com/korchasa/flowai/commit/35b8b3344b87098712ba45331a95818f37a6b0c5))
* **bench:** note the retired flowai-bounded run dir ([5b35786](https://github.com/korchasa/flowai/commit/5b35786ad0097d12cb8a7e5c77821e28f7df935a))
* **bench:** record the cell split in the task file ([a1788bd](https://github.com/korchasa/flowai/commit/a1788bd6bd3cf1ef6d60a619063e99bcad3f43eb))
* **bench:** record the cross-session peek audit in SRS, SDS and the task ([e44d199](https://github.com/korchasa/flowai/commit/e44d199019ed1adf15c5c3661db6f3f4b9ec5b5c))
* **bench:** record the frozen-15 A/B pair ([fd3e302](https://github.com/korchasa/flowai/commit/fd3e3027f7489d16aa24c4cf7093607fb117a2fc))
* **bench:** ten of the eleven infrastructure failures were host pressure ([bfaf202](https://github.com/korchasa/flowai/commit/bfaf202d05998baaf4a11afcb5fd1c4b5ce52e23))
* close three in-progress tasks; sync SRS/SDS/index ([4b8204f](https://github.com/korchasa/flowai/commit/4b8204fd2cea2d866dcab83108d3035c231c684a))
* **dev:** teach root-cause-and-fix that a green scenario can measure nothing ([031a3d1](https://github.com/korchasa/flowai/commit/031a3d1f9fb2a55a50e7fef8dc56b5619fa17fac))
* **loop:** a scripted edit is not evidence it landed, and green siblings need re-measuring ([15e39ee](https://github.com/korchasa/flowai/commit/15e39ee44e40d9c488f4ee918b1db8981983b1f4))
* **loop:** an untracked red belongs to another session, and aborted columns are cheap to retry ([ad4cf4a](https://github.com/korchasa/flowai/commit/ad4cf4ac4f060a88ac012b4deaa5e024c705b0cf))
* **loop:** how a rule is phrased decides whether the repair holds ([1b233ed](https://github.com/korchasa/flowai/commit/1b233edfa08c02747f596c6f83f2c29bfd89a3fa))
* **loop:** re-measuring a flake hides a real cause as readily as it clears one ([eb9739b](https://github.com/korchasa/flowai/commit/eb9739b5e3dd50d1e90e92e10878913e80199b84))
* move vision into SRS constitution; add mission, failure modes, principles ([7220d0b](https://github.com/korchasa/flowai/commit/7220d0bb8c6980d6d3e27370c88d5563c58cdea2))
* note check-fr-coverage blind spot for #### sub-FR headings ([0737bdd](https://github.com/korchasa/flowai/commit/0737bdddd7563f54f9a18beb5baa1824efe9e01d))
* **root-cause-and-fix:** a one-hazard A/B measures the task ([ed5de9b](https://github.com/korchasa/flowai/commit/ed5de9bd5665a543fb02a689e03232bab48a6be4))
* **root-cause-and-fix:** read the verdict from the run log, not the report ([2d8e83d](https://github.com/korchasa/flowai/commit/2d8e83d9c60df62adfc905293edbfb8b1970a8b5))
* **root-cause-and-fix:** three signatures paid for by merging two bullets ([10dc9d0](https://github.com/korchasa/flowai/commit/10dc9d09091ea42a58210e3c6473b64266cf40ff))
* **sds,srs:** record why a refused ACP frame lost the dispatch result ([940cfa2](https://github.com/korchasa/flowai/commit/940cfa249ebe4d287bb3ae5cccb1b45f4afd6238))
* **srs:** add FR-BENCH-V1 Direction-I workhorse contract; close benchmark-requirements task ([548aeb2](https://github.com/korchasa/flowai/commit/548aeb2a90705ad41b67ed9f27aef2fbd96f3ae5))
* **srs:** reconcile requirements.md with ACP architecture ([ac6a655](https://github.com/korchasa/flowai/commit/ac6a655362b266d9b47153dedbce7e62bfe12b06))
* **srs:** record heading-marker coverage gap in FR-PLAN-OUTCOME-COMPLETENESS ([d4d3f57](https://github.com/korchasa/flowai/commit/d4d3f57f748d15b487299eb2bc14b300e63d0699))
* sync README + SDS with SRS constitution; rewrite Key Principles ([a27db4d](https://github.com/korchasa/flowai/commit/a27db4dcd66f5e806b57d35f306b3f40809a4502))
* **tasks:** annotate the run paths orphaned by the pre-cell layout retirement ([3c71f40](https://github.com/korchasa/flowai/commit/3c71f4068eae6fe157415c926be3bc6c303281e2))
* **tasks:** correct the review description token count ([d36e2b8](https://github.com/korchasa/flowai/commit/d36e2b86a6f5de276c702a4d543c8a21fa3dac39))
* **tasks:** draft plan-reco-ranking + review-existing-tests (SWE-bench breakdowns [#2](https://github.com/korchasa/flowai/issues/2)/[#3](https://github.com/korchasa/flowai/issues/3)) ([71c51f4](https://github.com/korchasa/flowai/commit/71c51f49ab8bfd7b158e77f63f9d7f0fbeb1e296))
* **tasks:** fill Variant A solutions for plan-reco + review-existing-tests ([27a2caa](https://github.com/korchasa/flowai/commit/27a2caa8dc38c11331c1a198c6ed4c22967daf24))
* **tasks:** make the global-workspace task's DoD derivable ([1e2a601](https://github.com/korchasa/flowai/commit/1e2a601d2ee33b2fcf075c3a7b569abda04811a5))
* **tasks:** mark the two verified DoD items of plan-outcome-completeness ([1cf4d2e](https://github.com/korchasa/flowai/commit/1cf4d2e0f7a4e866cd106f9870e0aee83770c9ad))
* **tasks:** record the STOP decision and the sweep that verified it ([ae61e68](https://github.com/korchasa/flowai/commit/ae61e68bbb5798e2a36b1a953f6e2e22d3f08a7b))
* **tasks:** triage the 2026-09-02 sweep and record its known gaps ([2523ca5](https://github.com/korchasa/flowai/commit/2523ca5deb7be3d9888d43d7a339697c63d450c3))
* warn against estimating agent wall-clock from human-effort proxies ([51f636e](https://github.com/korchasa/flowai/commit/51f636e8ee4c7b31aed878610d18b88d04334e66))
* wire principles to FR (Realized by) and close 3 coverage gaps ([c5c3715](https://github.com/korchasa/flowai/commit/c5c37153e6406584931534ab18407b13db9f1d23))

## [0.14.0](https://github.com/korchasa/flowai/compare/v0.13.17...v0.14.0) (2026-06-21)


### ⚠ BREAKING CHANGES

* **acceptance-tests:** the acceptance-test runner no longer supports the direct-CLI
transport; ACP is the only transport.

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>

### Features

* **acceptance-tests:** migrate IDE control to ACP transport (FR-ACCEPT.ACP) ([a7cd8c4](https://github.com/korchasa/flowai/commit/a7cd8c420b5748bb2c9eafd4a1f0b0055967f3f5))


### Documentation

* **tasks:** mark ci-bump-actions-to-node24 done after green CI ([287ca53](https://github.com/korchasa/flowai/commit/287ca5395fb0de4238418a3ee85b33aa02b92fff))

### [0.13.17](https://github.com/korchasa/flowai/compare/v0.13.16...v0.13.17) (2026-06-20)


### Features

* **acceptance-tests:** add claude.json for maintenance severity calibration scenario ([ed6d0b7](https://github.com/korchasa/flowai/commit/ed6d0b7d38624a267da503e7bcae3dc1fadeeff8))


### Tests

* **check-skills:** regression-guard the framework-only-check dormancy bug ([8e1605d](https://github.com/korchasa/flowai/commit/8e1605d329caee54e3ec3891d419d76318fd947b))
* **maintenance:** raise interactive step timeout for delegated scan parity ([f7c148a](https://github.com/korchasa/flowai/commit/f7c148af7ce0ea18edefb17cae2c05027a9113b5))


### Documentation

* **srs:** forward-declare FR-ACCEPT.ACP for the ACP-migration plan ([466e98a](https://github.com/korchasa/flowai/commit/466e98aaa1bf55fe52d6d4d806558ab002261a0d))
* **tasks:** migrate doc-anchors-validate-hook task to new-shape path ([41578a5](https://github.com/korchasa/flowai/commit/41578a566a44fbf41a4e1476c8731e76e46bffcb))
* **tasks:** plan ACP migration; supersede opencode adapter task ([95dd1be](https://github.com/korchasa/flowai/commit/95dd1be6f9f14dd45b0e6b79dc9cee41c48fd93f))
* **tasks:** reconcile doc-anchors-validate-hook DoD to shipped reality ([b5fc39c](https://github.com/korchasa/flowai/commit/b5fc39ced61f5e4338b51e7598bea10a8f8d87e2))


### Continuous Integration

* bump setup-deno and action-gh-release to Node 24 runtimes ([06ac56b](https://github.com/korchasa/flowai/commit/06ac56bfd44f3241e5026d13f294a45929bb969b))

### [0.13.16](https://github.com/korchasa/flowai/compare/v0.13.15...v0.13.16) (2026-06-20)


### Features

* **skills:** enforce WHEN-trigger in skill descriptions + rewrite weak ones ([3b719a8](https://github.com/korchasa/flowai/commit/3b719a8ab5cab5eb498271f713d341da8fbf5338))

### [0.13.15](https://github.com/korchasa/flowai/compare/v0.13.14...v0.13.15) (2026-06-18)


### Code Refactoring

* **beta:** consolidate ide-bridge pack into beta ([69d029f](https://github.com/korchasa/flowai/commit/69d029fca72f84f805756e61fc985a57f3193142))


### Documentation

* **readme:** harmonize install layout by IDE ([c7ede64](https://github.com/korchasa/flowai/commit/c7ede645e51173e429f0c4db2a6febb872ad7b77))

### [0.13.14](https://github.com/korchasa/flowai/compare/v0.13.13...v0.13.14) (2026-06-17)


### Features

* **beta:** doc-anchors hook honors committed .salpignore skip files ([ffe43d7](https://github.com/korchasa/flowai/commit/ffe43d7c0cad003b8bfb6b0e9fe6b36e8f2e0d71))
* **beta:** redesign select-llm-model data layer into two subcommand CLIs ([edf1c5f](https://github.com/korchasa/flowai/commit/edf1c5fb0dbbfa81acda875dcf017d5d3117ec3b))


### Bug Fixes

* **acceptance:** block mocked tool via absolute path and discovery builtins ([bfaa77f](https://github.com/korchasa/flowai/commit/bfaa77fa73396312b8d7ec329a78e104eb52d512))
* **acceptance:** detect mocked tool in pipe and post-assignment Bash forms ([5d7d9c8](https://github.com/korchasa/flowai/commit/5d7d9c80e5c42307bba8d38be7baf63a7964b809))
* **beta:** select-llm-model fail-fast — stop probing curl, forbid bypass ([57b5a66](https://github.com/korchasa/flowai/commit/57b5a660140fd98377233ebfc29c65a6995b1971))


### Documentation

* recommend plugin marketplace for Claude/Codex + fix README catalog drift ([aa9e0d8](https://github.com/korchasa/flowai/commit/aa9e0d83b36251803102d7f4bafd389e297e80d7))

### [0.13.13](https://github.com/korchasa/flowai/compare/v0.13.12...v0.13.13) (2026-06-13)


### Features

* **beta:** select-llm-model skill — task-driven LLM recommender (FR-MODEL-SELECT) ([2d2b3bb](https://github.com/korchasa/flowai/commit/2d2b3bbf2380530ef4a647c6dcf594898eaf25b1))

### [0.13.12](https://github.com/korchasa/flowai/compare/v0.13.11...v0.13.12) (2026-06-13)


### Features

* **beta:** doc-anchors hook delegates fixes to a subagent ([00370b8](https://github.com/korchasa/flowai/commit/00370b834308df6acec1a11dfcaecb3032c42a5f))


### Agent Changes

* apply reflect-suggested doc fixes (task convention + SALP-in-prose) ([ad82822](https://github.com/korchasa/flowai/commit/ad82822f1cbbc29ed05418ee3d5f11360d359de9))

### [0.13.11](https://github.com/korchasa/flowai/compare/v0.13.10...v0.13.11) (2026-06-13)


### Features

* **maintenance:** 5 self-contained read-only scan agents (FR-MAINT-SCAN rev.2) ([411fea4](https://github.com/korchasa/flowai/commit/411fea4e5b236d602c586c94a7b75d4069261b72))

### [0.13.10](https://github.com/korchasa/flowai/compare/v0.13.9...v0.13.10) (2026-06-05)


### Features

* **beta:** doc-anchors-validate Stop hook as opt-in Claude-only pack ([f95f702](https://github.com/korchasa/flowai/commit/f95f7027bb5ff61d49dc8b5cb8ea75d59b4b3003))
* **maintenance:** parallel read-only scan delegation (FR-MAINT-SCAN) ([9b096c0](https://github.com/korchasa/flowai/commit/9b096c002f16c5f55302c61ea6df7b3f83aae587))


### Bug Fixes

* **adapt:** resolve AGENTS template across install modes ([89ad357](https://github.com/korchasa/flowai/commit/89ad3576e0ca7423dd6258da0a49e93949a3aba1))

### [0.13.9](https://github.com/korchasa/flowai/compare/v0.13.8...v0.13.9) (2026-06-05)


### Features

* **core:** decision-level engagement — human reviews decisions, AI owns code ([7b9c61f](https://github.com/korchasa/flowai/commit/7b9c61facca779bad02121d7c8d539ccfb26f8e8))


### Chores

* **acceptance:** refresh verdict cache after review/implement atom reframe ([6e75f8c](https://github.com/korchasa/flowai/commit/6e75f8cbb55c2742c033a178e1bad21ad4445d91))


### Documentation

* **vision:** decision-level engagement + cognitive-debt framing ([84332b4](https://github.com/korchasa/flowai/commit/84332b48ad3e390b576d2d0366215975e5229892))

### [0.13.8](https://github.com/korchasa/flowai/compare/v0.13.7...v0.13.8) (2026-06-04)


### Features

* **plan:** mandate three solution-variant archetypes for non-obvious tasks ([1ef0eb5](https://github.com/korchasa/flowai/commit/1ef0eb5abe7649d359bb49afcffd3f87a485320f))


### Chores

* **agents:** relax CI await — Poll 15s, Wall-clock budget 180s ([ea4af57](https://github.com/korchasa/flowai/commit/ea4af57ea82b3398e5db9939eb902e04590b604f))

### [0.13.7](https://github.com/korchasa/flowai/compare/v0.13.6...v0.13.7) (2026-06-04)


### Features

* **push-atom:** tunable CI await — Poll interval + Wall-clock budget ([2cb72c5](https://github.com/korchasa/flowai/commit/2cb72c507b77b4cd300b5d02c7dd15e82833f514))

### [0.13.6](https://github.com/korchasa/flowai/compare/v0.13.5...v0.13.6) (2026-06-04)


### Features

* **maintenance:** FR-MAINT-SEVERITY — grade findings by Critical/High/Medium/Low ([055df36](https://github.com/korchasa/flowai/commit/055df366730438ad55a410b4f23a9c9cfe0717da))


### Bug Fixes

* **task:** sync maintenance-severity-scoring status with DoD checkbox state ([3058b58](https://github.com/korchasa/flowai/commit/3058b58ac53aa2858055b0534f062d04e5147cc5))


### Code Refactoring

* **acceptance-tests:** surface silent catches and fail-fast on missing framework ([49462f8](https://github.com/korchasa/flowai/commit/49462f8eba2944c8479d0cc1a5595c30031fb154))


### Tests

* **generate-composites:** cover validateCompositeCanon rejection paths ([1b1ccaa](https://github.com/korchasa/flowai/commit/1b1ccaaf09e53b72e8a6c3ddee73ce35493afca7))


### Agent Changes

* **maintenance:** add Verify Findings gate to close subagent false-positive loop ([5434017](https://github.com/korchasa/flowai/commit/54340171cea2d6ebf94e9c09e4bde648ab3e26f8))

### [0.13.5](https://github.com/korchasa/flowai/compare/v0.13.4...v0.13.5) (2026-06-04)


### Features

* **framework:** add FR-ACCEPT.OPENCODE — OpenCode adapter requirement ([391b61d](https://github.com/korchasa/flowai/commit/391b61db586564260cd4ff3f1c81f7d808ef8388))
* **framework:** FR-ATOM-PUSH.CI-AWAIT — push atom awaits CI then invokes investigate on failure ([bd1c54b](https://github.com/korchasa/flowai/commit/bd1c54b5c9f66ace205ac4a89060af1e87d26460))


### Documentation

* **index:** back-fill 62 FR rows from SRS; legitimize one-pass back-fill ([de6ebde](https://github.com/korchasa/flowai/commit/de6ebde0c765e54c1dfcae5c663f0574d48c5ac8))
* **tasks:** drop legacy flowai- prefix from completed task files ([5f3645c](https://github.com/korchasa/flowai/commit/5f3645ce7065cce355040eb8d01314eb53c70e20))


### Code Refactoring

* **acceptance-tests:** tighten optional-chaining and adapter symmetry ([7219a77](https://github.com/korchasa/flowai/commit/7219a77fa31e25fe11aeca366b48d0c9e7fa5e32))


### Agent Changes

* apply reflect-suggested improvements ([fdba86e](https://github.com/korchasa/flowai/commit/fdba86e01a2189bec98d28ca85c8fe7cce75cc4c))

### [0.13.4](https://github.com/korchasa/flowai/compare/v0.13.3...v0.13.4) (2026-06-04)


### Features

* **framework:** open SALP namespace set — drop seed allowlist ([adc9759](https://github.com/korchasa/flowai/commit/adc9759d27a0366aee674f790d5349c36076bc7d))

### [0.13.3](https://github.com/korchasa/flowai/compare/v0.13.2...v0.13.3) (2026-06-04)


### Features

* **framework:** adopt SALP framework-wide — finalize task DoD ([8421f14](https://github.com/korchasa/flowai/commit/8421f1403a58698529e86f612e16c4d87354a129))
* **framework:** adopt SALP framework-wide — Phase 2 (internal docs + code) ([973557f](https://github.com/korchasa/flowai/commit/973557f19ee8484bbc20e7e71ab137f795bb498a))
* **framework:** adopt SALP framework-wide — Phase 3 (downstream-facing surfaces) ([a775b89](https://github.com/korchasa/flowai/commit/a775b89d439fc2b7cee92d6f21bbe5449b883b4e))
* **framework:** adopt SALP framework-wide — Phase 4 (memex pack) ([9c69c17](https://github.com/korchasa/flowai/commit/9c69c179edc867e8652b5f576f6d028f22958f77))

### [0.13.2](https://github.com/korchasa/flowai/compare/v0.13.1...v0.13.2) (2026-06-03)


### Features

* **framework:** introduce SALP anchor protocol — Phase 1 infra ([f4354cd](https://github.com/korchasa/flowai/commit/f4354cd0376d2bdd08f96e548e523e2cc261f280))


### Agent Changes

* **core:** add ship-task composite for SDLC continuation from a ready task file ([a37a55b](https://github.com/korchasa/flowai/commit/a37a55b389de57c27799352581069fa7470c2d09))
* **framework:** document wrapper-level _params prohibition for composites ([db6a18a](https://github.com/korchasa/flowai/commit/db6a18afda18296b8464cf79a822b508b5dd9b44)), closes [#9](https://github.com/korchasa/flowai/issues/9)

### [0.13.1](https://github.com/korchasa/flowai/compare/v0.13.0...v0.13.1) (2026-06-02)


### Features

* **engineering:** add AI IDE plugin skills ([e485646](https://github.com/korchasa/flowai/commit/e485646296f6b431661079d6a14c1b821dc34df4))
* **plan:** make persistent tasks canonical ([259fe7a](https://github.com/korchasa/flowai/commit/259fe7accde6594527725a2a45ed2ce7e8976d36))


### Bug Fixes

* **engineering:** map Codex plugin subagents to skills ([7c7526b](https://github.com/korchasa/flowai/commit/7c7526b4c1eddd243af4af60406943a4e9a468b7))
* **plugins:** install codex dogfood packs ([30c9204](https://github.com/korchasa/flowai/commit/30c9204f1fb1d8b5548d6ccf75d295cbb56a2d6b))
* **plugins:** isolate local marketplace namespace ([7d1cce1](https://github.com/korchasa/flowai/commit/7d1cce1574102f9bb697268890be735cf9f78602))
* **plugins:** use technical codex marketplace label ([6b3ecba](https://github.com/korchasa/flowai/commit/6b3ecba4d65d470b1881e011e08b7e88307091b7))


### Documentation

* **srs,tasks:** close FR-DIST.MARKETPLACE with runnable evidence ([9941c7b](https://github.com/korchasa/flowai/commit/9941c7bee1ccc4bcda9e7423f3112d1db4e335ae))


### Chores

* **dev:** add session-history-analyzer skill, listing script, and analyzer subagent ([3e9805e](https://github.com/korchasa/flowai/commit/3e9805e6b50427408ac9b7ede1e1dcb5f3630184))


### Agent Changes

* **engineering:** add plugin marketplace skill ([0b2920c](https://github.com/korchasa/flowai/commit/0b2920c5125249b49d2a7b26bf61ecf2a61f1d91))
* resolve docs via schema roles ([fe4dd4f](https://github.com/korchasa/flowai/commit/fe4dd4f147bb3fcf40e3d78ee7382adc6de7b1ea))

## [0.13.0](https://github.com/korchasa/flowai/compare/v0.12.19...v0.13.0) (2026-05-24)


### ⚠ BREAKING CHANGES

* model-invocable skill /do is renamed to /implement.
Same TDD-cycle behaviour, clearer verb.

- Atom: framework/atoms/do.md → framework/atoms/implement.md;
  frontmatter `name: do` → `name: implement`.
- Manifest: atoms.do → atoms.implement (source/target paths);
  ship composite phase `atom: do` → `atom: implement`.
- Target dir: framework/core/skills/do/ → framework/core/skills/implement/;
  .gitignore entry updated.
- Acceptance scenarios moved under skills/implement/acceptance-tests/;
  ids `do-*` → `implement-*`, skill="implement", userQuery "/implement ...",
  class names `Do*` → `Implement*`. Primitive-name refs in comments
  updated (`do executes` → ``implement` executes`, etc.); natural-English
  occurrences ("do NOT tell it", "what should we do") preserved.
- SRS: FR-ATOM-DO → FR-ATOM-IMPLEMENT (heading, ID, description body,
  acceptance scenario IDs); FR-SHIP five-atom list updated.
- SDS: §3.0 generation pipeline + commands/skills lists refreshed;
  §3.1.1 ship composite description renamed.
- README skill catalog: `do` row → `implement`.
- Documentation index: FR-ATOM-DO row → FR-ATOM-IMPLEMENT (alphabetical
  position preserved).
- framework/AGENTS.md: fixture template path repointed to
  framework/core/skills/implement/acceptance-tests/tdd-cycle-completes/.
- Task frontmatter: generate-skills-from-atoms.md `implements:`
  FR-ATOM-DO → FR-ATOM-IMPLEMENT (body narrative kept as historical).
- Cache cleanup: stale do-* and do-with-plan-* cache dirs git-rm'd.
- Smoke acceptance: `implement-tdd-cycle-completes` PASS under the
  renamed canon.

Full sweep deferred to user:
  deno task acceptance-tests -f implement
  deno task acceptance-tests -f ship
* removes /commit-beta and /do-with-plan slash commands.
Functionality preserved under /commit (renamed canon) and /ship respectively.

- Delete legacy `commit` standalone primitive (17 acceptance scenarios);
  migrate 16 universal-commit scenarios under the renamed canon (drop
  `suggest-reflect` — auto-invoke already covered by commit-beta scenario).
- Delete deprecated `do-with-plan` composite end-to-end: wrapper, 6
  acceptance scenarios, manifest entry, generator target.
- Rename atom `commit-beta` → `commit` (frontmatter `name`, manifest
  `atoms.commit`, source path, target path, .gitignore entry, example
  scope in `agent(commit): …`). Move 3 existing commit-beta acceptance
  scenarios under `commit/`; rebuild ids and userQuery slashes.
- Refresh docs: SRS FR-DO-WITH-PLAN marked [x] Removed; FR-REVIEW-COMMIT,
  FR-SHIP, FR-SKILL-COMPOSE, FR-JIT-REVIEW descriptions rewritten;
  SDS §3.0 Primitive Inventory + §3.1.1 composite descriptions
  refreshed (8→7 generated targets, 10→8 commands); README skill
  catalog and Documentation Map updated; `framework/AGENTS.md` template
  path repointed to a live fixture; `plan-exp-permanent-tasks` atom
  composite-example note updated.
- Fixture data: `scripts/check-skills_test.ts` composite-exemption
  tests swap `do-with-plan` → `ship`; `acceptance_discovery.ts`
  A/B comment refreshed.
- Cache cleanup: remove stale `commit-beta-*` cache dirs; smoke
  acceptance scenarios `commit-auto-invoke-reflect`, `commit-basic`,
  `review-and-commit-approve` all PASS under the renamed canon.

Full sweep deferred to user via:
  deno task acceptance-tests -f commit
  deno task acceptance-tests -f review-and-commit
  deno task acceptance-tests -f ship

### Features

* add workflow orchestration and plugin refresh checks ([b4c9cd0](https://github.com/korchasa/flowai/commit/b4c9cd0070c8613958fbdb71d8a948655d0ea32b))
* **plugins:** remove flowai-workflow pack ([a5201c5](https://github.com/korchasa/flowai/commit/a5201c55d8a69776f44bfa1e87623e4b08a1da99))
* **plugins:** replace auto-install with sync-plugins-local dogfood loop ([7308796](https://github.com/korchasa/flowai/commit/7308796f42f26361d35ef496a9623ec17be3fe7c))
* retire legacy commit and do-with-plan; rename commit-beta atom to commit ([58a2057](https://github.com/korchasa/flowai/commit/58a2057806dc7e1b1567228e45d32d5446cc9162))
* **review:** merge jit-review into review atom ([824d273](https://github.com/korchasa/flowai/commit/824d2733e22231760ea63c706bc7916aab4c6b5b))
* shorten flowai primitive names ([2a56298](https://github.com/korchasa/flowai/commit/2a56298f93e9519a4c5c2aa62411d923d4c9b3ea))


### Bug Fixes

* **acceptance-tests:** type timer ids as ReturnType<typeof setTimeout> ([bae7491](https://github.com/korchasa/flowai/commit/bae7491ba2b4b2fec1bcfbf65e332333a918a5d0))


### Code Refactoring

* **sync-plugins-local:** harden TOML parsing and Claude install plan ([8e33292](https://github.com/korchasa/flowai/commit/8e33292ad811a3598c6bbe8fd285da311b85f70c))


### Documentation

* add SDS §3.0 Primitive Inventory and wire into Documentation Map ([db3c38b](https://github.com/korchasa/flowai/commit/db3c38bcb426a33f5b29a9a406f4d6c1f3994067))
* add skill-agent rename task ([99555ca](https://github.com/korchasa/flowai/commit/99555ca382388766281815b8b6c14a5d370f15ad))
* format prompt extraction skill ([ecc9a0e](https://github.com/korchasa/flowai/commit/ecc9a0e69b8b08e9a2d9215ec1446ece4131bb06))
* **framework:** drop stale workflow pack entry ([d46a83c](https://github.com/korchasa/flowai/commit/d46a83cce50d07967bc13c0d43880f9ee4ef4956))


### Agent Changes

* apply reflect-suggested improvements ([ddbc15c](https://github.com/korchasa/flowai/commit/ddbc15ccb942bda53467a39a8453a3c378532ef2))
* rename atom do → implement (skill + FR + manifest) ([07f0092](https://github.com/korchasa/flowai/commit/07f0092448e563d2f79ba0b7d02d62ee925cdec3))


### Tests

* **acceptance:** refresh cache after commit + implement rename ([6e00087](https://github.com/korchasa/flowai/commit/6e0008775a199846d70e6fe86afd2b5bfa05cf83))

### [0.12.19](https://github.com/korchasa/flowai/compare/v0.12.18...v0.12.19) (2026-05-20)


### Features

* **flowai-update:** narrow update to project integration ([37a622f](https://github.com/korchasa/flowai/commit/37a622fb9053d5b3c5155f46dacb64dffd68b9fb))
* **workflow:** add flowai-workflow pack ([077af4c](https://github.com/korchasa/flowai/commit/077af4c1d7eaf031f28cf8c1bad40eca2795ce09))

### [0.12.18](https://github.com/korchasa/flowai/compare/v0.12.17...v0.12.18) (2026-05-18)


### Documentation

* **plugins:** record codex marketplace smoke evidence ([3583ebf](https://github.com/korchasa/flowai/commit/3583ebf8424974b2580996a153f8cdce93bf5dc6))


### Code Refactoring

* **skills:** move composite sources out of primitives ([312b473](https://github.com/korchasa/flowai/commit/312b473c49356eb09900f4a4aca7f15fc9e91534))

### [0.12.17](https://github.com/korchasa/flowai/compare/v0.12.16...v0.12.17) (2026-05-17)


### Features

* **flowai-do:** new TDD implement atom (Commit 6/9) ([724fc4d](https://github.com/korchasa/flowai/commit/724fc4dba985354711f6b4ae9c321a9d2db839e5))
* **flowai-push:** new safe git push command (Commit 7/9) ([59d5ff9](https://github.com/korchasa/flowai/commit/59d5ff99cc9f10fd50ba15a309537d0c44099e99))
* **flowai-ship:** terminal full-cycle composite (Commit 8/9) ([63a597d](https://github.com/korchasa/flowai/commit/63a597da941c76f04dbc926bb11a8f0b5c574de6))
* **ide-bridge:** add cross-IDE delegation pack with worker subagent ([92342f9](https://github.com/korchasa/flowai/commit/92342f907701fb717a22794c44214201e68c9b6f))
* **plugins:** add codex marketplace output ([c4cfa20](https://github.com/korchasa/flowai/commit/c4cfa20a31a477222ae62027c3412f065eb80cba))
* **skill-compose:** atom render pipeline + extract flowai-plan-exp-permanent-tasks (Commit 2/9) ([8ff8bdd](https://github.com/korchasa/flowai/commit/8ff8bddc0469a9b96bb30eacaede147747a2b6a8))
* **skill-compose:** composite template + regenerate review-and-commit / do-with-plan (Commit 4/9) ([b984dc8](https://github.com/korchasa/flowai/commit/b984dc81be23601235bd97140128804e74670a11))
* **skill-compose:** delete check-skill-sync.ts + composite-skills.ts (Commit 5/9) ([ef99673](https://github.com/korchasa/flowai/commit/ef99673f2971cf728921630430737e90dbaba173))
* **skill-compose:** extract flowai-review + flowai-commit-beta atoms (Commit 3/9) ([296ebe4](https://github.com/korchasa/flowai/commit/296ebe492bf0a4f8a00846f0a2ad60d8a5982f97))
* **skill-compose:** manifest + skeleton generator + leakage guard (FR-SKILL-COMPOSE, Commit 1/9) ([782dd4f](https://github.com/korchasa/flowai/commit/782dd4f7695a2e96df1f8f3d4422711ffd7040f3))


### Agent Changes

* apply reflect-suggested improvements ([b5008a7](https://github.com/korchasa/flowai/commit/b5008a7befeb1dc231328e919dec8088c022daf4))


### Documentation

* **flowai-ship:** deprecate flowai-do-with-plan, doc sweep (Commit 9/9) ([e866b52](https://github.com/korchasa/flowai/commit/e866b522a169758f79a0a42de76fe63ffe3b5efd))


### Build System

* **skill-compose:** gitignore generated SKILL.md as build artefacts ([a630a50](https://github.com/korchasa/flowai/commit/a630a50d5d42823d36f3e175458fa0f6ab31fcf5))


### Chores

* **skill-compose:** finalize atom hardening and acceptance sweeps ([9887881](https://github.com/korchasa/flowai/commit/9887881921c3af030c95c12d8656139539a6c251))

### [0.12.16](https://github.com/korchasa/flowai/compare/v0.12.15...v0.12.16) (2026-05-16)


### Features

* **dist:** full-featured Claude Code plugin install (FR-DIST.MARKETPLACE round 2) ([f2253cd](https://github.com/korchasa/flowai/commit/f2253cd994dafab4b67be8d2b547547125d97d74))
* **dist:** publish all six packs to Claude Code marketplace ([18a4c31](https://github.com/korchasa/flowai/commit/18a4c31da27061c7ce98754abe228be9d2949100))


### Agent Changes

* apply reflect-suggested improvements ([f4d18a8](https://github.com/korchasa/flowai/commit/f4d18a851c5fe0a2e8ff52796bd49a779a60689f))

### [0.12.15](https://github.com/korchasa/flowai/compare/v0.12.14...v0.12.15) (2026-05-16)


### Bug Fixes

* **dist:** move category + keywords to marketplace entry (FR-DIST.MARKETPLACE) ([aa528e0](https://github.com/korchasa/flowai/commit/aa528e0a55d07b21b475a2400b372125009cb8b8))

### [0.12.14](https://github.com/korchasa/flowai/compare/v0.12.13...v0.12.14) (2026-05-16)


### Features

* **dist:** pre-publish validator for plugin marketplace (FR-DIST.MARKETPLACE) ([abca943](https://github.com/korchasa/flowai/commit/abca94325be42942df9704cba0f01200945b54c3))

### [0.12.13](https://github.com/korchasa/flowai/compare/v0.12.12...v0.12.13) (2026-05-16)


### Features

* **dist:** Claude Code plugin marketplace pilot (FR-DIST.MARKETPLACE) ([f37e740](https://github.com/korchasa/flowai/commit/f37e740eead83769f7af02e07b18352d42b6fa77))


### Documentation

* mark extract-cli-to-separate-repo task as done ([5e56294](https://github.com/korchasa/flowai/commit/5e5629473dcb0dd8d0d7cd18b4338254f12750ed))
* **readme:** fix sibling-repo callout (flowai-pipelines → flowai-workflow) ([8d91508](https://github.com/korchasa/flowai/commit/8d915080be1e57b6acc30ea01c1ecd26d9235690))
* **readme:** reflect post-split repo layout ([dda848f](https://github.com/korchasa/flowai/commit/dda848f429555eb7faadf37796b37a5302ae7e07))

### [0.12.12](https://github.com/korchasa/flowai/compare/v0.12.11...v0.12.12) (2026-05-16)


### Code Refactoring

* decommission monorepo CLI (Phase 4) ([37aa308](https://github.com/korchasa/flowai/commit/37aa30818389d54f287b30a3efa8780ed7f3272e))

### [0.12.11](https://github.com/korchasa/flowai/compare/v0.12.10...v0.12.11) (2026-05-16)


### Code Refactoring

* **cli:** prep for CLI extraction to standalone repo ([a6ea67f](https://github.com/korchasa/flowai/commit/a6ea67fc54f03965a9985eeae0e7216f65e777f1))

### [0.12.10](https://github.com/korchasa/flowai/compare/v0.12.9...v0.12.10) (2026-05-15)


### Code Refactoring

* **framework:** remove skill infix from skill names ([655a8f2](https://github.com/korchasa/flowai/commit/655a8f2902eb1dcba424b7383e48031228946dbb))

### [0.12.9](https://github.com/korchasa/flowai/compare/v0.12.8...v0.12.9) (2026-05-13)


### Features

* **review-and-commit:** promote beta workflow ([d66afa4](https://github.com/korchasa/flowai/commit/d66afa4a44f10132963c45148b5ae814502264d4))

### [0.12.8](https://github.com/korchasa/flowai/compare/v0.12.7...v0.12.8) (2026-05-11)


### Code Refactoring

* rename benchmarks → acceptance-tests throughout codebase ([f26d8cf](https://github.com/korchasa/flowai/commit/f26d8cfe44eff19846331b7e1b9d1108c738db75))

### [0.12.7](https://github.com/korchasa/flowai/compare/v0.12.6...v0.12.7) (2026-05-11)


### Documentation

* **srs:** mark FR-DO-WITH-PLAN done, backfill index.md, retarget evidence ([aaa9a21](https://github.com/korchasa/flowai/commit/aaa9a21a681e928df599b545c6c1c6b19af60359))


### Code Refactoring

* split oversized modules into focused sub-modules ([48442e4](https://github.com/korchasa/flowai/commit/48442e4b82c8749a685fa852ccc72add77aadfdd))

### [0.12.6](https://github.com/korchasa/flowai/compare/v0.12.5...v0.12.6) (2026-05-10)


### Features

* **bench/skill:** -beta lifecycle policy + close beta coverage gap ([0418207](https://github.com/korchasa/flowai/commit/04182072adfda6772fbebfce88b24b729342c249))
* **commands:** add flowai-do-with-plan composite (FR-DO-WITH-PLAN) ([7c8d3d9](https://github.com/korchasa/flowai/commit/7c8d3d9465fec6a44f1fa390d418a219394c5a70))


### Agent Changes

* apply reflect-suggested improvements ([ed104a3](https://github.com/korchasa/flowai/commit/ed104a3909a9c00618e8013dceaf4c09efc9c5b6))


### Code Refactoring

* **bench:** reduce trigger benchmarks from 9 to 3 per skill ([2e565e0](https://github.com/korchasa/flowai/commit/2e565e07cc6ec48e6fd99664fa924d82844b3682))

### [0.12.5](https://github.com/korchasa/flowai/compare/v0.12.4...v0.12.5) (2026-05-09)


### Features

* **bench:** resource guards for spawned agents (FR-BENCH-GUARDS) ([a8402d5](https://github.com/korchasa/flowai/commit/a8402d51fec5e82672c6b89b2c0c02ad6d03d0f8))
* **commit,review-and-commit:** derive task status from DoD checkboxes ([eeda186](https://github.com/korchasa/flowai/commit/eeda186aa991b429b0ad0da08ae826a6d90b2439))
* **epic:** align flowai-epic with new task layout ([f917ebb](https://github.com/korchasa/flowai/commit/f917ebbce1011e2f0e06dd68f03b4237d73ccba7))
* **plan-exp,epic:** SRS-inline **Tasks:** back-pointer (FR-DOC-TASK-LINK) ([4280319](https://github.com/korchasa/flowai/commit/4280319da1d36fba36bc32dc0ee0bc219411d415))
* **plan-exp:** new flowai-plan-exp-permanent-tasks command ([719f60a](https://github.com/korchasa/flowai/commit/719f60a13073ef40da632ab1858a956108c5c939))
* **plan-exp:** step 2 loads related committed tasks into context ([a025751](https://github.com/korchasa/flowai/commit/a025751b47375b136986e87b8af2b5e75ebe7322))
* **reflect:** rescue points to /flowai-plan-exp-permanent-tasks (FR-DOC-RESCUE) ([44d2533](https://github.com/korchasa/flowai/commit/44d2533009204e42884a5982c0a9dd6d1192e4db))


### Bug Fixes

* **skill/configure-deno-commands:** prevent fork-loop in scripts/test.ts ([be24556](https://github.com/korchasa/flowai/commit/be245568692d806f71942f600144de6bc4998558))


### Documentation

* **adr:** record ADR-0002 (trigger benchmarks) and ADR-0003 (hotspot refactor) ([0b8ccb1](https://github.com/korchasa/flowai/commit/0b8ccb1df8197e6b190fb209a233c1f1ad0bfe1e))


### Agent Changes

* drop day folder from task path layout ([dbfcdc1](https://github.com/korchasa/flowai/commit/dbfcdc11a345d857795d8c12aba4080f302d7e08))
* remove ADR primitive in favor of first-class committed tasks ([46c6908](https://github.com/korchasa/flowai/commit/46c6908afc537feee5d2bb55e640f16b24422fd4))


### Chores

* **bench:** refresh cache after FR-BENCH-GUARDS lib additions ([0d69402](https://github.com/korchasa/flowai/commit/0d69402b1cdbb52c6786b88d5d8f7c1f05e01a9e))
* **tasks:** ungitignore + add task-format validator (coexistence-aware) ([c04639b](https://github.com/korchasa/flowai/commit/c04639b5575f4582e98bdf0e63e226428da02f2c))

### [0.12.4](https://github.com/korchasa/flowai/compare/v0.12.3...v0.12.4) (2026-05-03)


### Bug Fixes

* **bench:** self-heal stale benchmarks.lock from crashed prior runs ([f0501bd](https://github.com/korchasa/flowai/commit/f0501bd09f1285c5ae370701fb2177e280043080))


### Agent Changes

* implement ADR-0001 — flowai-plan-adr as parallel planning skill ([81621e4](https://github.com/korchasa/flowai/commit/81621e41bcd9587b4e247393392dc5bfa1750b58))

### [0.12.3](https://github.com/korchasa/flowai/compare/v0.12.2...v0.12.3) (2026-05-02)


### Features

* **bench:** isolate sandbox $HOME from user-level skills (FR-BENCH-ISOLATION) ([bda6132](https://github.com/korchasa/flowai/commit/bda61327e123cde962eb085889faad8a1ffa14fe))

### [0.12.2](https://github.com/korchasa/flowai/compare/v0.12.1...v0.12.2) (2026-05-02)


### Features

* **bench:** add skill trigger benchmarks (FR-BENCH.TRIGGER) ([b8beee0](https://github.com/korchasa/flowai/commit/b8beee06756e8018a6d3d5836507b93b353c037d))
* **scripts:** add sync-global task to install framework to user-level IDE dirs ([74e16b6](https://github.com/korchasa/flowai/commit/74e16b64cb272062f9590b92a1f262d013979379))
* **skill-maintenance:** add 7 architectural review categories ([1291110](https://github.com/korchasa/flowai/commit/12911101f5c5751ff3bcebe3b1a20ebf7b752246))


### Tests

* **cli:** isolate bare-IDE test in tmp cwd with .flowai.yaml ([bcb191b](https://github.com/korchasa/flowai/commit/bcb191b4f9b223b8ce538956498df27861abad53))


### Code Refactoring

* **cli:** decompose runSync, renderSyncOutput, and main() ([69f8fa6](https://github.com/korchasa/flowai/commit/69f8fa6333f10bd24bacff0a349339dd1d47fd51))
* **runner:** decompose runScenario orchestrator into phases ([a5a41b5](https://github.com/korchasa/flowai/commit/a5a41b5421acca54082a5230871f356d700a34dc))
* **sync:** decompose sync() orchestrator into per-phase helpers ([86d55dd](https://github.com/korchasa/flowai/commit/86d55dd318ee15b910c3c477c5842e71256458d6))
* **task-bench:** decompose main() into discovery/run/report phases ([31c76d0](https://github.com/korchasa/flowai/commit/31c76d079f5d51d18c76868d790b46949c35428f))
* **trace-renderer:** split renderScenarioDetail into helpers ([3833a86](https://github.com/korchasa/flowai/commit/3833a86b8f41abdf8efa4bd507fe3b10e9e49b4f))


### Documentation

* **agents:** pre-authorize git push for solo project ([274899b](https://github.com/korchasa/flowai/commit/274899b1526c8ead636e3146be7c4a7a642542d5))
* **bench:** drop meta-questions from false-use trigger patterns ([beb1fa0](https://github.com/korchasa/flowai/commit/beb1fa0e929e1e9700bc781ef2d23fc3c608d2ed))
* **rules:** apply reflection findings from skill-maintenance task ([d1be30c](https://github.com/korchasa/flowai/commit/d1be30c0a607f15a7b5c36141b00384dfe5e2042))


### Chores

* **bench:** cache 21 passing trigger sample-run results (3 skills) ([311277f](https://github.com/korchasa/flowai/commit/311277f6a04b5590e37b98e9935d35a155dda31a))
* **config:** remove obsolete .flowai.yaml configuration file ([b3d4ec4](https://github.com/korchasa/flowai/commit/b3d4ec43aad00043a445f56ac3c1e437b8e0a090))


### Agent Changes

* apply reflect-suggested improvements ([2f73220](https://github.com/korchasa/flowai/commit/2f73220bd2c523768ff1e7e4552dca7b917dc934))


### Styles

* **trace-renderer:** apply deno fmt after refactor ([16feecc](https://github.com/korchasa/flowai/commit/16feeccec0109c43294fbbac169ba95a5657d13b))

### [0.12.1](https://github.com/korchasa/flowai/compare/v0.12.0...v0.12.1) (2026-04-30)


### Features

* **core:** add flowai-plan-adr — record ADRs in documents/adr/ (FR-DOC-ADR) ([c2b1c9e](https://github.com/korchasa/flowai/commit/c2b1c9e75458cb4dcc9863362c36861b3d315b14))
* **core:** add Interconnectedness Principle to docs system (FR-DOC-LINKS [x] + 5 pending) ([53fea85](https://github.com/korchasa/flowai/commit/53fea855b81af977fba66863d54423c8909cb4e6))
* **core:** flowai-plan maintains documents/index.md (FR-DOC-INDEX) ([015cab2](https://github.com/korchasa/flowai/commit/015cab2a042163e9996dfd25db57b14ff66295fd))
* **core:** flowai-reflect surfaces decisions for ADR capture (FR-DOC-RESCUE) ([c313d57](https://github.com/korchasa/flowai/commit/c313d57d2b0049c673e01f6f043f6e28b197ad24))
* **core:** maintenance Documentation Health category benchmark + FR-DOC-LINT [x] ([7f8df9f](https://github.com/korchasa/flowai/commit/7f8df9f6aaa2a4378b55844933e1b1a4ddbb6056))
* **core:** migrate code-to-doc references to GFM links (FR-DOC-IDS [x]) ([4fe8e55](https://github.com/korchasa/flowai/commit/4fe8e5542eaf4d6be3ef9aa5f3fec854683abe88))
* **core:** rewrite Interconnectedness Principle to GFM-everywhere (revises 53fea85) ([b00a6f5](https://github.com/korchasa/flowai/commit/b00a6f5a871230329dd605901686097eb38239fb))
* **core:** unified Q&A format scoped to numbered question + agent's-choice semantics (FR-UNIVERSAL.QA-FORMAT) ([a721ae5](https://github.com/korchasa/flowai/commit/a721ae5aa232cf48ff60e304ce123b835a6bee06))
* **engineering:** add flowai-diagnose-benchmark-failure (FR-DIAGNOSE-BENCH) ([d687637](https://github.com/korchasa/flowai/commit/d6876379b25b28a67274794e64ffedd81c9da25d))
* **memex:** scaffold memex structure and implement save functionality ([2950367](https://github.com/korchasa/flowai/commit/295036792ea901bb9bb4244bf0e73f772af0ca9c))


### Bug Fixes

* **benchmarks:** restore baseline by adding required sandboxState to integration tests ([860e53a](https://github.com/korchasa/flowai/commit/860e53ac6f2f5aa8b0123050c0a1bcdb5818a3a9))
* **qa-format:** scope FR-UNIVERSAL.QA-FORMAT to short-option Q&A; exempt rich-content alternatives ([1387119](https://github.com/korchasa/flowai/commit/1387119f1bbd9f3c396359bdadcabe7b62991489))


### Agent Changes

* apply reflect-suggested improvements ([dd1847d](https://github.com/korchasa/flowai/commit/dd1847daec6e70347ce101a6cbb450f29a334edb))
* codify forward-motion rule (FR-BENCH.RULES) — agents proceed without re-confirmation after authorization ([10d5242](https://github.com/korchasa/flowai/commit/10d524286b60e309bc4c555c128be78e8341e267))
* **commit:** solve reflect double-commit + harden composite reflect step ([8d27a98](https://github.com/korchasa/flowai/commit/8d27a9821c5589e4dc64ea22f818064d5d529080))


### Chores

* **benchmarks:** refresh cache after full sweep on feat/core-doc-llmwiki ([5026e7f](https://github.com/korchasa/flowai/commit/5026e7fdd4059d1adfb3ce4521f76e4dfb873930))


### Documentation

* **sds:** add §3.16 Documentation System summarizing FR-DOC-* (1/6) ([0e35294](https://github.com/korchasa/flowai/commit/0e35294b2d0f4f91dbe7840f076a758e7d41efda))
* **srs:** mark FR-DOC-ADR [x] after Phase 2 ADR skill ([7bb2288](https://github.com/korchasa/flowai/commit/7bb2288e549001a98f789b2683168ef6044a5964))
* **srs:** mark FR-DOC-IDS [x] after Phase 1 GFM migration ([b7bcfa5](https://github.com/korchasa/flowai/commit/b7bcfa5f425c21516d397808ee5861710cc5639e))

## [0.12.0](https://github.com/korchasa/flowai/compare/v0.11.0...v0.12.0) (2026-04-21)


### ⚠ BREAKING CHANGES

* **cli:** prefix-based orphan cleanup for framework sync
* **framework:** the following slash commands are renamed and now auto-invocable
by the model (users keep manual invocation via the new slash form):

- flowai-reflect                       -> flowai-reflect
- flowai-reflect-by-history            -> flowai-reflect-by-history
- flowai-review                        -> flowai-review
- flowai-plan                          -> flowai-plan
- flowai-epic                          -> flowai-epic
- flowai-investigate                   -> flowai-investigate
- flowai-maintenance                   -> flowai-maintenance
- flowai-adapt-instructions            -> flowai-adapt-instructions
- flowai-setup-agent-code-style-ts-deno   -> flowai-setup-agent-code-style-ts-deno
- flowai-setup-agent-code-style-ts-strict -> flowai-setup-agent-code-style-ts-strict

High-risk commands stay as user-only under commands/:
flowai-commit, flowai-commit-beta, flowai-review-and-commit,
flowai-review-and-commit-beta, flowai-init, flowai-update, flowai-adapt.

Each converted skill gets:
- Frontmatter description rewritten in "Use when ..." form with explicit
  Do-NOT gates to reduce spurious auto-invocation.
- A new no-spurious-invocation benchmark (10 in total) that asserts the
  model does NOT trigger the skill on adjacent out-of-scope requests.
- Co-located benchmark ids/skills renamed with the flowai- infix.

Cross-refs updated:
- Composite commands (commit, commit-beta, review-and-commit*, update)
  now reference /flowai-reflect, flowai-review, etc.
- SRS (documents/requirements.md), SDS (documents/design.md),
  documents/benchmarking.md, README.md, CLAUDE.md/AGENTS.md, core pack.yaml,
  CLI tests (cli_test.ts, source_test.ts, sync_test.ts),
  scripts/check-naming-prefix_test.ts, scripts/check-pack-refs_test.ts,
  scripts/check-skill-sync.ts.
- cli/src/bundled.json regenerated via `deno task bundle`.

Verification:
- deno task check: 246 | 386 | 134 passed | 0 failed.
- All 7 validators green (check-skills, check-agents, check-skill-sync,
  check-pack-refs, check-naming-prefix, check-traceability,
  check-srs-evidence).
- Grep-guard: 0 stale path refs, 0 stale name-string refs outside
  historical task files.

NOTE: real benchmark runs (`deno task bench -f flowai-*` and
composite regression) were not executed in this commit — those are
LLM-judged and costly; run them separately before publish.

Implements: FR-PACKS.STRUCT, FR-PACKS.SKILL-INVARIANT, FR-HOWTO.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

### Features

* **cli:** prefix-based orphan cleanup for framework sync ([0b6d4a3](https://github.com/korchasa/flowai/commit/0b6d4a32dfe44b73c647b039bb7a2bf2c0f5c468))
* **coverage:** add prototype for per-FR coverage report and evidence scanning ([711a0ea](https://github.com/korchasa/flowai/commit/711a0eaf50d6ec7129d0044bca74c23b32734991))
* **framework:** convert 10 user-commands to agent-invocable skills ([98ff65e](https://github.com/korchasa/flowai/commit/98ff65e16cfc488eb70d591a952536a1418f5237))


### Bug Fixes

* **bench:** correct PreToolUse casing + env-aware matcher for claude adapter ([c0fa0da](https://github.com/korchasa/flowai/commit/c0fa0da5132d535b91f3405cfc81a6f6828837cb))
* **bench:** drop secondary asserts in two no-spurious-invocation scenarios ([5f4831e](https://github.com/korchasa/flowai/commit/5f4831e116dba80670d529221cde1d5e00f2ce91))
* **bench:** harden claude-code mock hook + tolerant content assertions ([b2a1898](https://github.com/korchasa/flowai/commit/b2a18982bbc407b6150941aa91837a3ac93fd99c))
* **bench:** implement per-scenario streaming cache writes for benchmark results ([0c6d0d3](https://github.com/korchasa/flowai/commit/0c6d0d385824c3afd66b1bb340e6a27426aa083c))
* **reflect-by-history:** correct session paths + add path override ([0ec9237](https://github.com/korchasa/flowai/commit/0ec9237dbfb239494de0f25c089e0706eaef5690))


### Tests

* **cli:** assert skills/ install without disable-model-invocation ([89016d8](https://github.com/korchasa/flowai/commit/89016d8a6c1df377d3cb4a9f8114d59fdc3c5b5a))


### Chores

* **bench:** cache 38 newly-passing scenarios across all packs ([b255ce3](https://github.com/korchasa/flowai/commit/b255ce3e784b386301dd0dfebcebe44b1c8fa241))
* **bench:** cache results from migration verification suite ([a1c718a](https://github.com/korchasa/flowai/commit/a1c718aa39c3a41bd9f938a07bf92b0829b90f76))


### Agent Changes

* **engineering:** add flowai-ai-ide-runner — run prompts across IDE CLIs ([8343fcb](https://github.com/korchasa/flowai/commit/8343fcbd418455a59ccc6f9c43367a252c837048))
* **engineering:** add flowai-jit-review — Catching JiTTests for diffs ([2297fa4](https://github.com/korchasa/flowai/commit/2297fa4895c55abf5392cfa0e9cafffe0da77d5d))
* **framework:** add FR acceptance gate across plan→review→commit cycle ([e87bf7c](https://github.com/korchasa/flowai/commit/e87bf7c717fc4f4b3b16eae76d92aa6c512341ce))

## [0.11.0](https://github.com/korchasa/flowai/compare/v0.10.0...v0.11.0) (2026-04-19)


### ⚠ BREAKING CHANGES

* **cli:** `flowai` / `flowai sync` in a cwd without
`<cwd>/.flowai.yaml` but with `~/.flowai.yaml` now uses the global
config instead of creating a new project-local config. Opting a
project into local install requires creating `<cwd>/.flowai.yaml`
(e.g. via `flowai --local`). In `-y` mode with no configs on disk,
the CLI now generates a global config (was: project). `flowai
migrate` now refuses to run without an explicit scope flag.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
* **cli:** `flowai` and `flowai sync` no longer prompt to install
newer CLI versions. They print `Update available: X → Y. Run
`flowai update` to install.` and proceed. `flowai update` remains the
sole entry point that spawns `deno install`. Silent when up to date,
network-failing, or skipped via `--skip-update-check`.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
* **engineering:** remove flowai-mermaid-validate hook

### Features

* **bench:** benchmark result cache (FR-BENCH-CACHE) ([fc6c979](https://github.com/korchasa/flowai/commit/fc6c9792db17daa8900092ddcec5f95a46f9495e))
* **cli:** notify-only update check in `flowai` / `flowai sync` ([1c93c98](https://github.com/korchasa/flowai/commit/1c93c9863c99c20924e39a324a3cf505eb37592b))
* **cli:** three-mode scope flags (--global/--local/--auto) ([1821335](https://github.com/korchasa/flowai/commit/1821335a43c473f912f27dec789748ec88b436c5))


### Bug Fixes

* **core:** session scope honors explicit user ask ([38d0f05](https://github.com/korchasa/flowai/commit/38d0f056b0aa90e1c4f975370f2f62e95e8024eb))


### Tests

* **core:** add doc-sync-gate regression benchmark for flowai-commit-beta ([35b48f5](https://github.com/korchasa/flowai/commit/35b48f5488266c224a4a567027337aa364740c18))


### Agent Changes

* populate Documentation Map in AGENTS.md ([ba0b4b6](https://github.com/korchasa/flowai/commit/ba0b4b606c1f11ca10ced8d3d3720de021ebbeea))


### Documentation

* **agents:** note Deno crypto.subtle.digest BufferSource quirk ([6730755](https://github.com/korchasa/flowai/commit/67307555c527d523f177201bf45c123a365ff297))
* **readme:** sync with current framework and CLI surface ([566152c](https://github.com/korchasa/flowai/commit/566152c564d3622e9763a2f5e19a1caffca98c82))


### Chores

* **engineering:** remove flowai-mermaid-validate hook ([7793a46](https://github.com/korchasa/flowai/commit/7793a460eccc04a6459b0a085c48c306c7205d41))
* maintenance sweep — cleanup orphans, fix doc drift, align vision ([4ddb765](https://github.com/korchasa/flowai/commit/4ddb765f2654045e4d411d90cfef218a953702b0))

## [0.10.0](https://github.com/korchasa/flowai/compare/v0.9.0...v0.10.0) (2026-04-18)


### ⚠ BREAKING CHANGES

* **core:** make flowai-investigate autonomous

### Features

* **cli:** truthful sync output, --dry-run, global target-dirs preview ([698508a](https://github.com/korchasa/flowai/commit/698508a5693096c0a565e867d3931d24d768105e))
* **core:** make flowai-investigate autonomous ([fbfe978](https://github.com/korchasa/flowai/commit/fbfe9788f16b80fd85cc813c569140d5f0ce52c1))

## [0.9.0](https://github.com/korchasa/flowai/compare/v0.8.2...v0.9.0) (2026-04-17)


### ⚠ BREAKING CHANGES

* **core:** remove flowai-answer command

### Bug Fixes

* **ci:** bundle after version bump so _version.ts reflects release ([6a59516](https://github.com/korchasa/flowai/commit/6a59516406bddd6346536459359d3e5176da2b56))


### Chores

* **core:** remove flowai-answer command ([76d2423](https://github.com/korchasa/flowai/commit/76d24235ebba69684ca96bb28310698c001a7438))

### [0.8.2](https://github.com/korchasa/flowai/compare/v0.8.1...v0.8.2) (2026-04-16)


### Features

* **core:** add --global sync mode for user-level framework install ([135865e](https://github.com/korchasa/flowai/commit/135865e3b55a841d5e2bbded5e2b6f4527fcaceb))
* **core:** extend check-srs-evidence to validate line-number refs ([c0580c8](https://github.com/korchasa/flowai/commit/c0580c86211c11cd6ecc72e95e2c492becad4646))
* **core:** reflection follow-ups — SRS-evidence validator, InMemoryFs mkdir, authoring docs ([a31baf3](https://github.com/korchasa/flowai/commit/a31baf3e1be21de5fbcc65db91f63deb013d93ce))
* **skills:** auto-invoke flowai-reflect on session complexity ([976a60a](https://github.com/korchasa/flowai/commit/976a60a5c990b333e36d41ea0445610a852a2add))


### Tests

* **core:** benchmark auto-invoke reflect, drop redundant step-7 divergence ([db18623](https://github.com/korchasa/flowai/commit/db1862360a672411402e9bb4783a310ec9f9b4c7))


### Chores

* ignore .claude/scheduled_tasks.lock ([a86d302](https://github.com/korchasa/flowai/commit/a86d30245dc3a3591178f312ebfe6ecc3cc431a9))

### [0.8.1](https://github.com/korchasa/flowai/compare/v0.8.0...v0.8.1) (2026-04-16)


### Features

* **core:** add streamlined commit-beta skills with targeted doc sync and benchmark A/B testing ([0ac874e](https://github.com/korchasa/flowai/commit/0ac874eb8c701b701eab713041900cc6e4ad90ba))
* **core:** auto-apply critique in flowai-plan instead of gating refinement on user input ([682865f](https://github.com/korchasa/flowai/commit/682865f400dc8f45354dd376e7a889daa29828a3))
* **core:** replace terse Artifact/Fix/Evidence format with self-contained narrative sections in reflect skills ([f7a007c](https://github.com/korchasa/flowai/commit/f7a007cabc6fc25c36e46a334bfea5946a1f6e11))
* **rules:** replace evidence-in-SRS with two-type traceability placement ([88580f0](https://github.com/korchasa/flowai/commit/88580f065f16a8ef8b2f783db326c69af9429262))


### Code Refactoring

* **ci:** split pipeline into check + release jobs ([d91bf77](https://github.com/korchasa/flowai/commit/d91bf777e36c43042a54bc52b0f51a6a73e0c1f8))

## 0.8.0 (2026-04-12)


### ⚠ BREAKING CHANGES

* **framework:** framework/core/assets/ no longer ships
AGENTS.documents.template.md or AGENTS.scripts.template.md.
pack.yaml `assets:` map is now single-entry. Downstream
projects must run `/flowai-update` to collapse their legacy
three-file AGENTS.md layout; `flowai-update` detects the
legacy layout and guides a per-file confirmation merge.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
* All skill names changed from af-* to flow-*.
Commands like /af-commit are now /flow-commit.

Co-authored-by: Cursor <cursoragent@cursor.com>
* **rules:** Rule files moved from .mdc extension to RULE.md in directories.
Cursor IDE will automatically detect and load rules from new structure.

### Features

* add 'fail fast' strategy to AGENTS rules ([8557845](https://github.com/korchasa/flowai/commit/855784514d0a54f89cfa03ee9141a3ec263cedc1))
* add af-skill-generate-code and context-inefficiency benchmark scenario ([bcd1d50](https://github.com/korchasa/flowai/commit/bcd1d5062dc608217a35a8056c906dfb13d2dac6))
* add Cursor desktop and OpenCode guides to skills catalog ([ed5718e](https://github.com/korchasa/flowai/commit/ed5718eff822af1921085dfc0479fcc17571df05))
* add extract-claude-code-prompt skill for prompt reverse-engineering ([1b5f4c2](https://github.com/korchasa/flowai/commit/1b5f4c29c96df898e5c13bd99255004537646a53))
* add flow-skill-playwright-cli and update requirements ([e1321c1](https://github.com/korchasa/flowai/commit/e1321c1a032451e2c11b316686e2d8196494e5d9))
* add how-to guide for writing DEP ([723de86](https://github.com/korchasa/flowai/commit/723de86a6d92ad7a6aeeb705ff7a44b4a9d6e414))
* add new commands and enhance existing development workflows ([0926ab2](https://github.com/korchasa/flowai/commit/0926ab25351fc036d8dee32dcb4fecf8f0d2919c))
* add QA command for task verification and cleanup ([73ce2d0](https://github.com/korchasa/flowai/commit/73ce2d0e30f462f8b5d7d67b3bfa7182bd58a8db))
* add reflect command ([27488f2](https://github.com/korchasa/flowai/commit/27488f2d26e8c576dbf4e6cd8736aafe06f91bf7))
* **af-engineer-skill:** add references and scripts ([576ec4d](https://github.com/korchasa/flowai/commit/576ec4dd92b77567d914af0cfc0d7f7e19d25687))
* **af-engineer-subagent:** add subagent engineering skill ([fad0b60](https://github.com/korchasa/flowai/commit/fad0b6070728ddf89eb75700ee195d2e1907a0ca))
* **af-init:** add component inventory and dev commands configuration ([aa42252](https://github.com/korchasa/flowai/commit/aa422520cee9383c5fd293b6d359b26e4ce93233))
* **af-init:** add standard interface commands to project template ([907de72](https://github.com/korchasa/flowai/commit/907de72a23c2a51e199542d77986b72ee8bba5f2))
* **af-init:** improve brownfield workflow and agent template ([70df9b3](https://github.com/korchasa/flowai/commit/70df9b38999f2a91f4ab26fc5acef3454f0851e5))
* **af-init:** move documentation generation from script to agent ([fa66a4b](https://github.com/korchasa/flowai/commit/fa66a4bae492ed1c047de9c6adf3337f4b21ad68))
* **af-init:** preserve PROJECT_RULES on AGENTS regeneration ([82d5968](https://github.com/korchasa/flowai/commit/82d5968912b58e210d96184646ba5a102fe794ec))
* **af-setup-code-style:** add Deno and strict TS setup skills ([e899178](https://github.com/korchasa/flowai/commit/e899178a2fd2d265c28cd7d639f9340fbf5f3d6e))
* **af-skill-ai-skel-ts:** add AI agent scaffold skill ([bc8ac83](https://github.com/korchasa/flowai/commit/bc8ac83faf5593a5d32c2a2f77d2b0beced4f962))
* **af-skill-configure-deno-commands:** add skill for standardizing deno dev commands ([41962cd](https://github.com/korchasa/flowai/commit/41962cd3c777636a839b4626fbf4497fc5c81d71))
* **af-skill-configure-strict-typescript:** add strict TypeScript configuration skill ([dd0f449](https://github.com/korchasa/flowai/commit/dd0f44910c4e4fb3275b521c9b656822a80f275f))
* **agents:** add flow-console-expert subagent ([36ea657](https://github.com/korchasa/flowai/commit/36ea657e5821c63f0d62f13115f0e29a2361b144))
* **agents:** add general-purpose executor agent ([e79843c](https://github.com/korchasa/flowai/commit/e79843cddc537cae605717ea15ed70e475b19d7f))
* **agents:** specify default models for prompt-engineer and skill-executor ([3a24d18](https://github.com/korchasa/flowai/commit/3a24d18aab7099de6def063f148291e66a4e72cf))
* **automation:** add automation pack with SDLC pipeline, role-specific subagents, and benchmarks ([9ad0482](https://github.com/korchasa/flowai/commit/9ad048212608863b5e3a06d96b9c994c33ba8610))
* **bench:** add pack-level AGENTS.md rules benchmarks and relocate templates ([eeb599d](https://github.com/korchasa/flowai/commit/eeb599d1e550da4dc8112be4dff940573775b9fc))
* **bench:** implement secure dockerized execution for benchmarks ([#4](https://github.com/korchasa/flowai/issues/4)) ([ce1d4c1](https://github.com/korchasa/flowai/commit/ce1d4c15745c4f2ac6ec103724016fe6bef1a35a))
* **benchmarks:** add 25 new benchmark scenarios for framework skills ([8673a36](https://github.com/korchasa/flowai/commit/8673a36cbc79ac080714d5f0bb59b4c498d1e6ee))
* **benchmarks:** add benchmark system for subagents ([8b738c5](https://github.com/korchasa/flowai/commit/8b738c574f72c9292d42605d9546a271f3e6f007))
* **benchmarks:** add multi-IDE support via adapter pattern ([#6](https://github.com/korchasa/flowai/issues/6)) ([97b19b8](https://github.com/korchasa/flowai/commit/97b19b88064f4fb943fa42e07c1fcf19aaa03537))
* **benchmarks:** add pack-scoped sandbox isolation and cross-pack reference validation ([2577303](https://github.com/korchasa/flowai/commit/25773036c196d1db43c8f699a1ba5390579f0cba))
* **benchmarks:** generate AGENTS.md from templates, add CLAUDE.md symlinks ([e86502b](https://github.com/korchasa/flowai/commit/e86502bb93c0b5cca4013c4db1d8a69b4ecc0012))
* **benchmarks:** migrate to stream-json, add NO_COLOR support, skip logic ([24338aa](https://github.com/korchasa/flowai/commit/24338aa1eb98a96aace698aa1a43bf3c7c30597e))
* **benchmarks:** switch judge to Claude CLI, add parallel execution and explicit trace IDs ([f75c2f1](https://github.com/korchasa/flowai/commit/f75c2f187fe4c888c2f513099d4f6999712b1357))
* **catalog:** add flow-commit agent for automated commit workflow ([e597da2](https://github.com/korchasa/flowai/commit/e597da2bf6dca338113394e6950c955edfd70f0b))
* **catalog:** add flow-convert-cursor-to-claude skill ([65bd29a](https://github.com/korchasa/flowai/commit/65bd29a60325e85d501a118e7c040c0ed7050f3f))
* **catalog:** add flow-execute and flow-plan agents ([24ad2ba](https://github.com/korchasa/flowai/commit/24ad2ba5e3bfdc95476095b553051b9a08af21cc))
* **catalog:** add flow-skill-deep-research skill and deep-research-worker agent ([43624a6](https://github.com/korchasa/flowai/commit/43624a61dddd0030760b91c2d6c780579a6e4387))
* **catalog:** disable model invocation for engineer and setup skills ([b4670b2](https://github.com/korchasa/flowai/commit/b4670b207af6ff6723dd888096669208c8bfdd08))
* **checks:** add naming prefix validator (NP-1: all primitives must use flowai- prefix) ([d326727](https://github.com/korchasa/flowai/commit/d326727e3aff2beddb7f6d21e546b7b10e136b06))
* **cli:** --version checks for updates and shows update command ([dc0db22](https://github.com/korchasa/flowai/commit/dc0db22023ae52c56cf0fa1d3fde5e1e256bedaa))
* **cli,framework:** add CLI update step to flow-update skill and version hint in IDE guard ([3529b98](https://github.com/korchasa/flowai/commit/3529b98f978c0e2c3a0f1f3c47a5ff38da81d850))
* **cli,update:** complete sync output for all primitive actions + frontmatter validation ([7dbcb5b](https://github.com/korchasa/flowai/commit/7dbcb5be1b5169da50e7e17be93f2a42aa1ca97d))
* **cli:** add --local sync mode; stop tracking .claude/ in git ([705c0d0](https://github.com/korchasa/flowai/commit/705c0d022b94aef2a1389ac9b7b7b29a1e089b77))
* **cli:** add `flowai loop` command for non-interactive Claude Code execution ([913a731](https://github.com/korchasa/flowai/commit/913a7317fb07d04fccbfa3bebb9b5230773e564e))
* **cli:** add `flowai update` self-update subcommand ([0e53a89](https://github.com/korchasa/flowai/commit/0e53a89ad149476f74c0a1c9cb4c42b5de6c48f7))
* **cli:** add migrate subcommand for one-way IDE primitives migration ([219b24a](https://github.com/korchasa/flowai/commit/219b24ad3843dbd016046474b44bb9c50cccdd94))
* **cli:** add non-interactive config generation for -y flag ([d8bffa7](https://github.com/korchasa/flowai/commit/d8bffa73ac469110723dd7ae81bbc4b8630e27ba))
* **cli:** add OpenAI Codex IDE as a first-class target ([6df3b8d](https://github.com/korchasa/flowai/commit/6df3b8d50c248d394fd75836ae5d60e02424a0b0))
* **cli:** add source override for installing from git branch or local path ([ad80930](https://github.com/korchasa/flowai/commit/ad80930ca92218b7d970cae2b7d5a82e8e632564))
* **cli:** decouple AGENTS.md templates from flowai-init scaffolds ([905ca97](https://github.com/korchasa/flowai/commit/905ca97508cea7e93de5cf748fe32e318e5eb297))
* **cli:** delete excluded framework resources during sync ([72ba321](https://github.com/korchasa/flowai/commit/72ba321260c50d14ff17de13437765704a63514e))
* **cli:** implement cross-IDE user resource sync (FR-10.8, FR-10.9) ([a34059f](https://github.com/korchasa/flowai/commit/a34059f2475d2c1e92f461cbafcd0311a1ead0f6))
* **cli:** interactive update prompt with deno.lock pinning fix ([1040dea](https://github.com/korchasa/flowai/commit/1040deaac22bea796a30297902c6bc0372e75c62))
* **cli:** sync core assets to IDE config dirs ([06a8aba](https://github.com/korchasa/flowai/commit/06a8abac0b2b748ae3018c6f0d45552a7bc9d944))
* command to build CLAUDE.md file using .cursor/rules ([8a82ab1](https://github.com/korchasa/flowai/commit/8a82ab16ce2e3e02d51f618c2d78c851a9823c56))
* **commands:** add analysis and gap filling step to execution workflow ([887b344](https://github.com/korchasa/flowai/commit/887b34445bf03c6e02df566b97769d41ee681eba))
* **commands:** add docs-check command ([79ab673](https://github.com/korchasa/flowai/commit/79ab673123661979e6f9ac1dd23d133668c8f861))
* **commands:** add error analysis workflow ([3367e92](https://github.com/korchasa/flowai/commit/3367e9230dcef65473c32aa3d912db327d6d5407))
* **commands:** add maintenance command ([f24db45](https://github.com/korchasa/flowai/commit/f24db456efe3d8e291ca64b1548514bb97efbca4))
* **commands:** add task-build-claude-md command with implementation script ([4a48cfd](https://github.com/korchasa/flowai/commit/4a48cfd05d4c9e33bbc495e8de62fe9dd9a6a4b1))
* **commands:** automate commit workflow with atomic grouping ([1033c25](https://github.com/korchasa/flowai/commit/1033c25576efc4894942dab6a0b4823cecc04b8a))
* **commands:** enhance init command workflow ([6a4f8c7](https://github.com/korchasa/flowai/commit/6a4f8c7bb66fd199d4bf1e37ace56796bbc0611e))
* **commands:** implement GODS framework and chat-first reasoning in planning ([90aeb21](https://github.com/korchasa/flowai/commit/90aeb213364c631c0b5f2672496997de37e39e92))
* **commands:** reorganize tasks and add agent rules ([88faf75](https://github.com/korchasa/flowai/commit/88faf75ef04fbc271e5c179e204375fb61952417))
* **configure-deno-commands:** require parallel buffered check execution ([5ab5860](https://github.com/korchasa/flowai/commit/5ab5860d8882abf3a14316ee70efee1350a6aaad))
* **core:** add flowai-reflect-by-history skill ([93d649a](https://github.com/korchasa/flowai/commit/93d649a266fa1cafc616102ad8ea455316c915c0))
* **core:** add parallel execution to deno task check and review/commit skills ([e715832](https://github.com/korchasa/flowai/commit/e715832d15bae08df09db261deef34a72d0e9b4a))
* **core:** integrate AskQuestion and SwitchMode tools for interactive clarification ([babd1fe](https://github.com/korchasa/flowai/commit/babd1feab62a47e706a073d6a34ef5e41372ae7e))
* **cursor:** add initial task docs, rule guidelines, and design docs; update README and .gitignore ([03857ee](https://github.com/korchasa/flowai/commit/03857ee3ee04cf567a9c8f62a15ae35d7e51eac9))
* **deno-cli:** add skill for managing Deno capabilities via CLI ([d3b627f](https://github.com/korchasa/flowai/commit/d3b627f496292ea8977b5f2d3298415c7d5b2c59))
* **deno-deploy:** add local debugging protocol and unstable APIs guide ([2e6cee9](https://github.com/korchasa/flowai/commit/2e6cee9be7c851b0f1131b2da3072e4a34c61e5e))
* **deno-deploy:** add skill for managing Deno Deploy cloud services ([e5d4b10](https://github.com/korchasa/flowai/commit/e5d4b1097ed25e2fbdaed8513dbc30758a074fac))
* **devcontainer:** add Claude Code auth forwarding from macOS Keychain ([99d3fa7](https://github.com/korchasa/flowai/commit/99d3fa771b609fe624ff54c89a8f66b3ee0236e4))
* **devcontainer:** add gh CLI auth and git credential helper to setup-container.sh ([3bd9387](https://github.com/korchasa/flowai/commit/3bd93879597115155278473158b555388ecf9378))
* enforce IDE-agnostic language and update skills ([90fb207](https://github.com/korchasa/flowai/commit/90fb207000082335d74d9e837cdf85d3d96defc7))
* **engineer-rule:** update Claude Code rule semantics based on experimental verification ([44986cf](https://github.com/korchasa/flowai/commit/44986cf377f7f86dee11959391c01c2327a2d0ea))
* **engineer:** add OpenCode IDE support to all engineer skills and docs ([1e50994](https://github.com/korchasa/flowai/commit/1e50994637e4c8beb7f37e20bda38798390e0ba1))
* **experiments:** add sweep subsystem and claude-md-length study ([d4a4a23](https://github.com/korchasa/flowai/commit/d4a4a238f4e663d0eced725cdac081068eeea1af))
* extend frontmatter for skills and agents with model tiers ([c06eea6](https://github.com/korchasa/flowai/commit/c06eea6f6e1d83bb6bdb7a2acfe8adac5356befa))
* **flow-cli:** add self-update check against JSR registry ([8c63c5e](https://github.com/korchasa/flowai/commit/8c63c5e6bb1b10aa2a65db5e9a4f9fcd82cb202e))
* **flow-commit:** enforce consolidation-first commit grouping ([78acd15](https://github.com/korchasa/flowai/commit/78acd158961d70562c0b03fdf02145c3c6ddc022))
* **flow-init:** add 'no tables in chat' rule to AGENTS template ([e8a2d65](https://github.com/korchasa/flowai/commit/e8a2d65eaead9895502654c3cb0f492509f085f3))
* **flow-init:** add CLAUDE.md symlink step and fix evidence references (FR-19) ([cbde0d4](https://github.com/korchasa/flowai/commit/cbde0d43bedbed15abdbae22ba9e112c110dcf27))
* **flow-init:** add Deno tooling option to interview ([fbf5151](https://github.com/korchasa/flowai/commit/fbf515151e81b7d9b6d9ddd092f3b404c3d1892a))
* **flow-init:** split AGENTS.md into domain-scoped files with manifest-driven generation (FR-12) ([1a08122](https://github.com/korchasa/flowai/commit/1a0812217d6cef9722c453cbce4dc628f226c0d6))
* **flow-reflect:** add undocumented discoveries and automation opportunity analysis ([7071875](https://github.com/korchasa/flowai/commit/7071875ab0379cc917fd64cc2b9b26c631b6ba2c))
* **flow-skill-executor:** add introduce-yourself step to workflow ([3ad6d54](https://github.com/korchasa/flowai/commit/3ad6d5421294d0fb04875e1cd3b57475d89f0216))
* **flow-skill-setup-ai-ide-devcontainer:** add feature discovery step and catalog (FR-20.11) ([29fef36](https://github.com/korchasa/flowai/commit/29fef36147e8006087e72ca4a8ef8dd8f168f6e9))
* **flow-skill-setup-ai-ide-devcontainer:** complete FR-20 coverage gaps (SDS, benchmarks, multi-CLI) ([7d6e54d](https://github.com/korchasa/flowai/commit/7d6e54d4a329764fa241c6a2265b377079b1a44a))
* **flowai-plan:** improve variant selection flow and fix interactive benchmark infrastructure ([1b47450](https://github.com/korchasa/flowai/commit/1b474503a61d12d60b03baa1edefb04225056d98))
* **framework,cli:** implement pack system — flowai-* renaming, hooks/scripts, rich sync output ([5662396](https://github.com/korchasa/flowai/commit/56623963e4c7bb3c914770dadce43ba4c20383e2))
* **framework:** add clarity review criterion and TS no-nested-ternary rule ([67c78a8](https://github.com/korchasa/flowai/commit/67c78a81528df332e3ad486f4b421b80b22ce42f))
* **framework:** add explicit git diff commands to flow-update skill ([3dab615](https://github.com/korchasa/flowai/commit/3dab6157ac6f0f159c55301642fcb8964a282508))
* **framework:** add flow-update skill and CLI IDE context guard ([e4c072f](https://github.com/korchasa/flowai/commit/e4c072fd386c85bf2d3975fe0c90c19e8352cf15))
* **framework:** add interactive-teaching-materials skill ([bbbda6e](https://github.com/korchasa/flowai/commit/bbbda6e1f19a1c0e07b9310d8fe642a9da433b82))
* **framework:** add skill adaptation to flowai-update ([47fdfc6](https://github.com/korchasa/flowai/commit/47fdfc6d13ef7adfb7ee027be7aa3277ecc5f056))
* **framework:** enrich variant analysis with Risks and Trade-offs ([15fe5cd](https://github.com/korchasa/flowai/commit/15fe5cdcfb668f323044f6b52ff61a69ce4cf67a))
* **framework:** mandatory Documentation Audit with gate and report template ([7e90ff5](https://github.com/korchasa/flowai/commit/7e90ff5be963fbf9c6e80abac3295e9f64ad89e2))
* **framework:** migrate benchmarks and runner to pack structure ([4b8161b](https://github.com/korchasa/flowai/commit/4b8161bab811afb3d9105fa9738e55c978a9bc1a))
* **framework:** migrate whiteboard from single file to per-session directory ([97419e3](https://github.com/korchasa/flowai/commit/97419e3a71077db1852478a9102489ba8a8e7b2e))
* **framework:** propagate FR-<ID> traceability rule to AGENTS template ([6f44e67](https://github.com/korchasa/flowai/commit/6f44e67ec90897458bbf76bfeb8605a5e6c6e710))
* **hooks:** add flowai-session-init-docs SessionStart hook ([bb89fdd](https://github.com/korchasa/flowai/commit/bb89fdd3677472114563e149849df684a6ad443a))
* **hooks:** add framework hooks with IDE-specific config generation ([729fa34](https://github.com/korchasa/flowai/commit/729fa34ac3352ccc9054ee57a1af149cc9033f62))
* implement unified benchmark trace with dashboard and skill grouping ([5474dfb](https://github.com/korchasa/flowai/commit/5474dfbe9c23487c0dd47e48248e1b60f3e8c0b7))
* **install:** add --yes/-y flag for non-interactive execution ([af87bc2](https://github.com/korchasa/flowai/commit/af87bc2a72791b84ee2dc894773e9329beb11188))
* **install:** add global installer for per-IDE agent/skill symlinks (FR-10) ([94817b5](https://github.com/korchasa/flowai/commit/94817b5a2118a8b1eae9c2d88b2de6cef6c70ce2))
* **install:** add remote execution and shell bootstrap (FR-10.6) ([b6de621](https://github.com/korchasa/flowai/commit/b6de621cd0b5cd1cb7ffd77348b2655fc15963ee))
* integrate product vision into AGENTS.md and af-init ([#5](https://github.com/korchasa/flowai/issues/5)) ([2d786db](https://github.com/korchasa/flowai/commit/2d786db3aed034fe92afe8bcf852516f883b284a))
* introduce .dev/ SPOT directory with symlink-based multi-IDE support ([9ac2a13](https://github.com/korchasa/flowai/commit/9ac2a1318ddde135193dac725088cfab790cc880))
* **maintenance:** add deno task scripts and config ([1a14040](https://github.com/korchasa/flowai/commit/1a140403747efab3a485954007f71444b61caf82))
* **maintenance:** make flowai-maintenance interactive with two-phase flow ([b1f01e3](https://github.com/korchasa/flowai/commit/b1f01e38fcbb6d421b537dc023422e7f873c0004))
* **mcp:** add configuration for Cloudflare browser rendering server ([d7e202f](https://github.com/korchasa/flowai/commit/d7e202fbfc3a59eb6300790fdbc847dae06ffe3f))
* migrate framework Python scripts to Deno/TypeScript (FR-13) ([0a778c1](https://github.com/korchasa/flowai/commit/0a778c1fc7e37ce41135b52f91c9f25efbb1955e))
* **pipeline:** add compact SDLC pipeline with Design and Review agents ([f2eb799](https://github.com/korchasa/flowai/commit/f2eb799f998f82dbd7e36a6a405095b272244629))
* **pipeline:** add flowai-pipeline-sdlc — local SDLC pipeline without GitHub ([cd20ac2](https://github.com/korchasa/flowai/commit/cd20ac23242922f741994388d277d251b0d99aba))
* **planning:** add Plan Persistence rule to save plans to whiteboard.md ([e00c89f](https://github.com/korchasa/flowai/commit/e00c89fd8100c870a6ca6c4b91569b72cdedbfed))
* **reflect:** add self-criticism step to reflection skills ([c172951](https://github.com/korchasa/flowai/commit/c172951cbc1c6248b962aa146c2d60947ab89a3b))
* replace /check with iterative /check-and-fix command ([94f7627](https://github.com/korchasa/flowai/commit/94f762709f2a34571833eb455163aada3d825e5c))
* **rules:** add skill-creator guide and scripts ([f5961dc](https://github.com/korchasa/flowai/commit/f5961dcbb393643b00df2401d790eda051ced94f))
* **scripts:** auto-disable ANSI colors when running under Claude Code ([7550a00](https://github.com/korchasa/flowai/commit/7550a00d0f53b77c933c657402def55916357cd8))
* **settings:** update permissions and add additional directories for flow-review-and-commit ([5e81f60](https://github.com/korchasa/flowai/commit/5e81f60d8524b75c7cf0e5a60dbd0480c020cda5))
* **skills:** add flow-spec skill for phased feature specifications ([294a12c](https://github.com/korchasa/flowai/commit/294a12cc54e433909f773500344791e5cdabbbb9))
* **skills:** add flowai-adapt command for standalone primitive adaptation ([fc206e8](https://github.com/korchasa/flowai/commit/fc206e834aff58a066c62b455df40a89eb77b29d))
* **skills:** add instruction coherence and tooling relevance checks to flowai-maintenance ([5d66f8a](https://github.com/korchasa/flowai/commit/5d66f8ac3d0c6542de8aad66a9976546c4763c0b))
* **skills:** add pre-flight project check to flowai-review ([9820c3c](https://github.com/korchasa/flowai/commit/9820c3c29b755d16f578d0be960277ab92df2a52))
* **skills:** close FR-21.3–21.6 universal skill & script requirements ([fe11fad](https://github.com/korchasa/flowai/commit/fe11fad59d704d6b17630f6a0e8bf9646cf54426))
* **skills:** enforce FR-21.1 agentskills.io compliance with validation and fixes ([c7d1b36](https://github.com/korchasa/flowai/commit/c7d1b362aa22bc82abc4377c2afe7cb706f7c0cb))
* **skills:** enforce FR-21.2 cross-IDE script path resolution ([971f660](https://github.com/korchasa/flowai/commit/971f660d05c4b5bbebdc7c5c3dd126a55ac3d2c5))
* **skill:** update flow-skill-analyze-context to focus on total cost estimation ([fed8ba2](https://github.com/korchasa/flowai/commit/fed8ba2e59a7ca26659c6763ca8af704adc97d8b))
* **sync:** implement user commands synchronization across IDEs ([f5471a7](https://github.com/korchasa/flowai/commit/f5471a75c9192b1b1fa36838bad02e280c96d0ac))
* **traceability:** add FR-* code-to-SRS traceability with verification script ([9a45172](https://github.com/korchasa/flowai/commit/9a45172e11c132fa4a7601b27c21e6697c860176))
* **traceability:** add FR-* code-to-SRS traceability with verification script ([5a6466e](https://github.com/korchasa/flowai/commit/5a6466e2342cb9af0242a9c1a28070bc2db88cfa))
* universal agent format + flow-cli distribution ([#7](https://github.com/korchasa/flowai/issues/7)) ([45ad03e](https://github.com/korchasa/flowai/commit/45ad03e200589c2a87644ef116ff35c4482ff41f))
* update /investigate command with iterative workflow ([99ee7f0](https://github.com/korchasa/flowai/commit/99ee7f01cbf1d103c41673fa73575e92a3d70abb))
* update commands ([a629309](https://github.com/korchasa/flowai/commit/a629309ce4d7f7bdd7c4f14b1217d26dbe240456))


### Bug Fixes

* **af-init:** align documentation generation with standard schema ([513960a](https://github.com/korchasa/flowai/commit/513960a3b8a392babcdd23b171f9ec3236cca1b3))
* **bench:** add pre-spawn skill mount check and short-output warning ([f1db2c9](https://github.com/korchasa/flowai/commit/f1db2c928651c69e4f83345eb61f908c1486bebf))
* **bench:** copy framework commands/ into sandbox .{ide}/skills/ ([23e8fe3](https://github.com/korchasa/flowai/commit/23e8fe3d3ec37d7ce103f98e75e9ea5bfae807ff))
* **bench:** correct checklist items in flowai-update benchmarks ([c33f73a](https://github.com/korchasa/flowai/commit/c33f73ab400d8f3a4229b0f3aaec9aa47ec2563d))
* **benchmarks:** add interactive mode to review scenarios (P3) ([c7f96d8](https://github.com/korchasa/flowai/commit/c7f96d88621d4ab4b74eca5b95f7703abecbe151))
* **benchmarks:** fix P5 strict checklists — skill fixes and interactive mode ([021a1f4](https://github.com/korchasa/flowai/commit/021a1f49c4ddca8fbdb0df3c6e796d5f34b655ef))
* **benchmarks:** fix P6 deterministic failures in flow-commit scenarios ([5767164](https://github.com/korchasa/flowai/commit/576716442a4feb1781db1237d54c314a36bc09a9))
* **benchmarks:** handle dynamic exit_code_zero in score test ([d85da90](https://github.com/korchasa/flowai/commit/d85da90d3b165645e313db589d457015146bb5d3))
* **benchmarks:** isolate sandbox with git init to prevent agent escaping to parent repo ([27d5386](https://github.com/korchasa/flowai/commit/27d5386ca57b23fffb977e536058d69fd9165209))
* **benchmarks:** overhaul benchmark infrastructure for reliability ([057e140](https://github.com/korchasa/flowai/commit/057e1406e0b6594a3fb7fb98f2f5d78236929d15))
* **benchmarks:** pass judge evidence via file to avoid E2BIG crashes ([c495e47](https://github.com/korchasa/flowai/commit/c495e471ac20c9877cfedb83f2c716e7d31463c9))
* **benchmarks:** switch engineer-skill/subagent scenarios to .cursor/ to avoid CLI write block ([3558527](https://github.com/korchasa/flowai/commit/355852710ea2d6428aa58d7f9a80dbfaa80d6b2b))
* **benchmarks:** update paths after pack migration, remove stale fixturePath overrides ([94fcc98](https://github.com/korchasa/flowai/commit/94fcc98348b1f61b6a6bf5f54f2e330095d8114c))
* **build:** add agent benchmarks to lint/test excludes, remove orphaned fixture ([3b3b528](https://github.com/korchasa/flowai/commit/3b3b5280bbe71684a360f3babe44cc7e6d87755e))
* **ci:** exclude integration tests from check (API/env dependent) ([145a126](https://github.com/korchasa/flowai/commit/145a12672bbd3145b51c87308a4a832add522cf5))
* **ci:** fix release step — create tags properly, fail early on notes ([d7d0dd0](https://github.com/korchasa/flowai/commit/d7d0dd0fadea935e6c3c3787a7347ee7534ec204))
* **ci:** pass --config to deno install --global in verify-install job ([0a5a6b4](https://github.com/korchasa/flowai/commit/0a5a6b41c33668c161fde8da23b712cc494ae7ab))
* **ci:** resolve non-existent tag in release notes generation ([2536259](https://github.com/korchasa/flowai/commit/2536259d8112defb6a2082ee66c318e4cdb4991a))
* **ci:** stop tracking generated flowai-hooks.json ([b069ed2](https://github.com/korchasa/flowai/commit/b069ed25bdc757fbee01be480bafa840f2c32816))
* cleanup ([7187ed0](https://github.com/korchasa/flowai/commit/7187ed045751616d317ca9d64c9b41d82ac4629a))
* **cli,framework:** clarify flowai sync subcommand in IDE context ([dd00d61](https://github.com/korchasa/flowai/commit/dd00d61f58f4b12dc0db239356d659674c92269e))
* **cli:** add explicit type annotation to cliffy action callbacks ([53c8674](https://github.com/korchasa/flowai/commit/53c86749b98ba7ca6f38f611b6abb5fd2de46db5))
* **cli:** exclude benchmarks and test files from skill distribution ([e98290d](https://github.com/korchasa/flowai/commit/e98290d779b09ce374ac966279a0fb74bfa81f55))
* **cli:** resolve TS2345 in cliffy action callbacks, add deno check to task-check ([4e98269](https://github.com/korchasa/flowai/commit/4e98269fd5b523813cee64df0af43fbe66a53701))
* **cli:** run sync integration test in temp dir to avoid side effects ([33da8f6](https://github.com/korchasa/flowai/commit/33da8f65ec0489418c8d8ef721eb0822e9a84cc7))
* **config:** remove source reference from .flowai.yaml ([c74dd95](https://github.com/korchasa/flowai/commit/c74dd9534270515cdc5054b28841f53e277ec844))
* correct deno fmt exclude config and sync flow-review whiteboard path ([3f61915](https://github.com/korchasa/flowai/commit/3f619156b6cc30288626bd1bcc8434059467e86a))
* **devcontainer:** fix OAuth auth, volume ownership, and error masking in templates ([941000a](https://github.com/korchasa/flowai/commit/941000ac960f7707777ab35313fcabe4b2b55fa0))
* **devcontainer:** switch Claude Code install to official script, expand features catalog ([4954d73](https://github.com/korchasa/flowai/commit/4954d738dbe01c0aa70e2d1ea6d14a28c002371e))
* **devtools:** correct Claude Code rule format in engineer-rule skill ([f8477bb](https://github.com/korchasa/flowai/commit/f8477bb76fa0e6fa88400c22fe086a3dc0a9f595))
* **docs:** correct spelling in plan.md instructions ([c83d897](https://github.com/korchasa/flowai/commit/c83d89718c7cf819634d0373afa5aea0b4263f45))
* **docs:** remove extraneous command from installation instructions in README ([4ab2137](https://github.com/korchasa/flowai/commit/4ab21379c4bee9fd01c629f9040faa94e33498de))
* **docs:** update AGENT.md references to AGENTS.md ([988d72e](https://github.com/korchasa/flowai/commit/988d72e5abd36a35878c7d213af3c2cf49074a0e))
* **docs:** update migration instructions in migrate-run-ts.md ([3f8c58a](https://github.com/korchasa/flowai/commit/3f8c58a58cbb2322c4831f32572a4c525b8b6752))
* **flowai-plan:** enable interactive mode in basic benchmark ([7e1357e](https://github.com/korchasa/flowai/commit/7e1357e0d498d1fab7dc354f78f0465439222f44))
* **flowai-review:** add deletion guard for entire directories ([f7bf231](https://github.com/korchasa/flowai/commit/f7bf2311595d8ae987ae0ea632386400465e6b63))
* **flowai-review:** gate stack-specific checks on manifest detection ([0605c8e](https://github.com/korchasa/flowai/commit/0605c8eaad2c14d07cbbeb471a7bf6912c648014))
* **fmt:** format benchmark file that broke CI ([224a4a7](https://github.com/korchasa/flowai/commit/224a4a71c4cc13779177d4a19c0b000cb0f676bb))
* **framework:** use system temp dir instead of _research_tmp in deep-research skill ([bb37250](https://github.com/korchasa/flowai/commit/bb372500b31dfa3b5dc1746df960285c2a0e73b8))
* **hook:** isGitCommit handles quoted strings, -c flags, and subshells ([7b5e194](https://github.com/korchasa/flowai/commit/7b5e1943c5731cecf570775e60bb83f4d8b61ad0))
* **install:** use full jsr: specifier for remote execution compatibility ([0da4a94](https://github.com/korchasa/flowai/commit/0da4a94955c6716b80b2667d7fab040df97a4838))
* **plan:** make critique step automatic instead of asking permission ([65e801b](https://github.com/korchasa/flowai/commit/65e801bd8e6543c2b6f07dc0ff8586e609557615))
* **publish:** un-exclude generated artifacts from JSR publish ([0bb79f3](https://github.com/korchasa/flowai/commit/0bb79f38d88db640d4643f596ac2ab241adf7021))
* **scripts:** use jsr: specifier in generate_agents.ts; close 10 FR-21 criteria ([7d14e0a](https://github.com/korchasa/flowai/commit/7d14e0aaf29fd4b26b7d34ab9e9ef07df9d43168))
* **security:** bump next from ^14.0.0 to ^15.5.10 in benchmark fixture ([ba4e081](https://github.com/korchasa/flowai/commit/ba4e0813868644f278182b909d4e308cb6365498))
* **skill:** make asset artifact verification unconditional in flowai-update ([b1b6817](https://github.com/korchasa/flowai/commit/b1b68177a389f223f11e5cf7c91671d65d0c0a18))
* **skills:** correct script path in analyze-context and remove --headed flag from playwright-cli ([e6a4a5c](https://github.com/korchasa/flowai/commit/e6a4a5ca95affafd344b5042904a9726108ffeb1))
* **update:** handle invalid YAML in parseFrontmatter gracefully ([e66c605](https://github.com/korchasa/flowai/commit/e66c605d111ff3131120644243d89bc266280f49))


### Continuous Integration

* **release:** merge CI jobs into single pipeline with standard-version automation ([acbfc03](https://github.com/korchasa/flowai/commit/acbfc03c4a94402b3244a66b25386884ecab6aaf))


### Build System

* add CI integrity checks and update judge model ([cf9552e](https://github.com/korchasa/flowai/commit/cf9552e454a160c5cf434eaf2bc8f549f48bd3af))
* **ci:** add custom release notes generation from conventional commits ([fac8e38](https://github.com/korchasa/flowai/commit/fac8e38ff9ea519160621ce0f0db2f0afe96afe5))
* **ci:** pin Deno to 2.7.11 to fix fmt mismatch ([0eca993](https://github.com/korchasa/flowai/commit/0eca993a707172175266d8be8a4cfbe93380145b))
* **ci:** pin Deno to 2.7.4 and revert HTML formatting ([1295040](https://github.com/korchasa/flowai/commit/1295040d67a543d8bafc0cdce43a5fdd69edd750))
* **ci:** pin Deno version to 2.7.11 ([1cee3d3](https://github.com/korchasa/flowai/commit/1cee3d3de6b7a5615b8710d04dfe43a196520b0c))
* exclude markdown files from formatting, cleanup worktrees.json ([2c2a2fe](https://github.com/korchasa/flowai/commit/2c2a2fea6466d91d720c6c4db5a4b9aa92e64918))
* pin GitHub Actions to SHA checksums ([9b06f47](https://github.com/korchasa/flowai/commit/9b06f47d34f859789d0ed5a28261cd4bc534c1a0))
* update deno.lock ([ef9543f](https://github.com/korchasa/flowai/commit/ef9543f0193e226ce62bd719764b17a716fdd605))


### Agent Changes

* add Benchmark TDD flow to project instructions ([ae12daa](https://github.com/korchasa/flowai/commit/ae12daa5de8c4d5e4a26b125fbe8a6f55841cfdb))
* add evidence links to all acceptance criteria in SRS ([d819ee4](https://github.com/korchasa/flowai/commit/d819ee4bb77ee8d1349fbb9c2427a7f9cebd107c))
* add relative paths rule to AGENTS.md and template ([605e556](https://github.com/korchasa/flowai/commit/605e556454eb40bc1073dfc23f3e724d9bd6c86e))
* **AGENTS:** update guidelines to include post-session review and evidence provision ([f3927e3](https://github.com/korchasa/flowai/commit/f3927e3ede008971910de28047e84ed65c8dd157))
* **commit-review:** separate responsibilities between review and commit, add whiteboard cleanup ([c79d0bc](https://github.com/korchasa/flowai/commit/c79d0bc2ed018ff033705b31afdca9894e2f0089))
* **core:** add dynamic doc discovery, whiteboard context, and parallel delegation benchmarks ([54656b6](https://github.com/korchasa/flowai/commit/54656b6b0042171ef90efcb764af5b778468fed6))
* fix inconsistent punctuation in project rules ([9138896](https://github.com/korchasa/flowai/commit/91388969495ec3e4531fdf6fbc28709115399050))
* **flow-commit:** add agent: commit type for AI config changes (FR-11) ([f11dcbc](https://github.com/korchasa/flowai/commit/f11dcbce601d651801ef09b6e5c231cc9b2fb5d5))
* **flow-commit:** add suggest-reflect step after commit ([00a6910](https://github.com/korchasa/flowai/commit/00a69102ef599110f29161c32ac4506c79f7ca66))
* **flow-engineer-hook:** add cross-IDE hook docs and benchmarks (FR-14, FR-15, FR-16) ([202657e](https://github.com/korchasa/flowai/commit/202657e1dbbf5e1b479d2c0eb9e643605aa08f44))
* **flow-review-and-commit:** implement composite review+commit command (FR-18) ([5e512cf](https://github.com/korchasa/flowai/commit/5e512cf23b9ed58112c68b3321692ecb3933e545))
* **flow-review:** inline workflows in composite skill, add sync check and benchmarks ([f804d83](https://github.com/korchasa/flowai/commit/f804d8304d93fd72eb0eb678eb7774ac90884fa2))
* **flow-skill-setup-ai-ide-devcontainer:** add devcontainer skill, update FR-10/FR-20 requirements ([0408c38](https://github.com/korchasa/flowai/commit/0408c38dd0e8ba2395d8cd2cd9da00c16b472c43))
* **flowai-commit:** add missing CLAUDE.md symlink in dynamic-doc-list fixture ([6271040](https://github.com/korchasa/flowai/commit/6271040a6de00d49a00d55ce9ee448dce0d8f04c))
* **flowai-reflect:** add cross-session pattern analysis ([d49b1a4](https://github.com/korchasa/flowai/commit/d49b1a40744d92f87ee5015e6117c1a5d74fdea3))
* maintenance — fix flow-* naming, improve skill instructions, add JSDoc ([c247581](https://github.com/korchasa/flowai/commit/c247581f535255858c9f096487e7d9f2f74dea60))
* replace bare @std/ specifiers with jsr: for standalone script independence ([be2839f](https://github.com/korchasa/flowai/commit/be2839f91cad7d3885a1a225e30d5ced36f09c98))
* replace flow-qa with flow-review combining QA and code review roles ([4149a7b](https://github.com/korchasa/flowai/commit/4149a7b8a2240362c1205e86cd16fc10c3e148b5))
* resolve IDE support scope to 3 IDEs (FR-17) ([5355740](https://github.com/korchasa/flowai/commit/5355740b4615d0e8da9ccaa13a6d6212a962ce7e))
* use portable <this-skill-dir> placeholder for bundled script paths ([07b005d](https://github.com/korchasa/flowai/commit/07b005d203a9764101131d41e99d502eb0bd0f67))


### Documentation

* add benchmark test-fitting and static mocks rules, clarify cross-pack ref checker ([cb965fa](https://github.com/korchasa/flowai/commit/cb965fa2333152d6df1f28dc293678d28b7bf83e))
* add CODE STYLE RULES for Go (Golang) ([e2f806d](https://github.com/korchasa/flowai/commit/e2f806df97fa9aa3c2992deec578b68d4cae44db))
* add code-style-typescript-deno.mdc with TS strict rules and Deno import guidance ([950352c](https://github.com/korchasa/flowai/commit/950352cdb1bf8b5c19a97f2177d1c56983695047))
* add deno-cli and deno-deploy to skill coverage matrix ([acd09fb](https://github.com/korchasa/flowai/commit/acd09fb1badc6734e412a7f56b7f45ecd1b5919b))
* add descriptions to command files for clarity and guidance ([89beca2](https://github.com/korchasa/flowai/commit/89beca27671472bfdbc3fe5a05e50cb22e89eec6))
* add flow-review-and-commit command and FR-18/FR-19 requirements ([60fb47b](https://github.com/korchasa/flowai/commit/60fb47bbf0531af7810516ad1c982f438abd340e))
* add guidelines for writing Product Requirements Documents (PRD) ([3548cf0](https://github.com/korchasa/flowai/commit/3548cf0858d667c6e07bf95c70ec5e3e7750c4d4))
* add IDE comparison and research documents ([dfa1821](https://github.com/korchasa/flowai/commit/dfa18214d9f8843e3e09f5141928d50e09445da8))
* add JSDoc to benchmark lib, rewrite scripts/AGENTS.md, clean up duplicates ([baf950e](https://github.com/korchasa/flowai/commit/baf950ee9546d07e45c4238146fa1cdb2d3c7411))
* add local check requirement for CI/CD edits ([49e3aa2](https://github.com/korchasa/flowai/commit/49e3aa27a7050876fba20efb512b99b976b59452))
* add logic-focused testing rule to AGENTS.md and template ([a7c8c16](https://github.com/korchasa/flowai/commit/a7c8c1657bedc7445a2ba1a150d736a60bb05902))
* add maintenance report to whiteboard ([7b0473d](https://github.com/korchasa/flowai/commit/7b0473dde820fb3f55982ead3f000d86ab185b35))
* add PoC rules and update task-answer command ([66faf13](https://github.com/korchasa/flowai/commit/66faf13e683d99fe9c17352076f7961285957162))
* add Product Vision Document creation command and guidelines ([3bb9386](https://github.com/korchasa/flowai/commit/3bb93865188bc512be250b00f3d11d810486ff3c))
* add Reference-First planning rule to AGENTS.md ([4172a53](https://github.com/korchasa/flowai/commit/4172a5392b97b29836e93890ea2a38c1d91671e8))
* add task planning and Q&A session guidelines ([e8f8c61](https://github.com/korchasa/flowai/commit/e8f8c612b1a96a8f1db88616fac2777696965807))
* add task-create-rule.md for Cursor IDE rule development ([3d02338](https://github.com/korchasa/flowai/commit/3d02338019a8f580f03b120b5796647c913d8a35))
* add task-write-skill.md for IDE Skill file creation ([8c7229a](https://github.com/korchasa/flowai/commit/8c7229a4a84c7a7a78fac7b0a72d4204205b48cb))
* **af-do:** clarify skill overview description ([4ec5488](https://github.com/korchasa/flowai/commit/4ec5488cc5c08d0aff1d1e6ce7890ed42beac30e))
* **AGENTS.md:** add TypeScript LSP plugin caveat for export ordering ([6551b41](https://github.com/korchasa/flowai/commit/6551b41af375670bc5dd35427b875035756d0c6b))
* **agents:** clarify TDD RED step scope ([df881c4](https://github.com/korchasa/flowai/commit/df881c4bd82fcd6140c84c87719f7ba8a19321fb))
* **agents:** reformulate session-start doc reading rule ([5b21688](https://github.com/korchasa/flowai/commit/5b21688e38296628b8b40d279d1c5b0bbf5ac54d))
* **agents:** update whiteboard references to per-session whiteboards directory ([d39e48c](https://github.com/korchasa/flowai/commit/d39e48c1f81bb8a862e8a907f9816839faaf450e))
* allow Russian in whiteboard.md ([8bde511](https://github.com/korchasa/flowai/commit/8bde511d10728ff15b72e150a59976ee2bfefc15))
* **bench:** enhance README with Docker isolation details and improved benchmark execution instructions ([be05f93](https://github.com/korchasa/flowai/commit/be05f937e77aa9a5e9983c68561d357e3b76b848))
* capture priming lessons from flowai-maintenance output-contract rework ([900dc84](https://github.com/korchasa/flowai/commit/900dc84fc6b5e85faf04481c9ccb5b5f60d53dd5))
* clarify documentation language requirements in RULE.md ([11520d5](https://github.com/korchasa/flowai/commit/11520d57412fe4ab5522a94605940aea7bbd05a7))
* clarify GIT_PAGER usage in task-commit.md ([f260fbf](https://github.com/korchasa/flowai/commit/f260fbfa73dd8c2bcbc01c065b6560feadcb3948))
* clean whiteboard — only remaining TODO items ([a97a033](https://github.com/korchasa/flowai/commit/a97a033c53867bb383a674ea683086280339a226))
* cleanup docs and tighten commit workflow guidelines ([33e1305](https://github.com/korchasa/flowai/commit/33e13057b104524068b44bd14a962daae87cb9ea))
* clear whiteboard after session ([cfd1531](https://github.com/korchasa/flowai/commit/cfd153154a3f6887f3c33f5a92e448e372423dae))
* **commands:** clarify commit and planning workflows ([7c1b725](https://github.com/korchasa/flowai/commit/7c1b725e86e111ab1fe582c7db2c3aa27bb2eb61))
* **commands:** sync task plan and do checklist ([2a5ff04](https://github.com/korchasa/flowai/commit/2a5ff04f215ff095507b76701e5a892df8a766c4))
* **cursor-desktop-guide:** add readonly field to subagent frontmatter schema ([8236012](https://github.com/korchasa/flowai/commit/8236012de0c2e81670710a3aae28445eea41e9cd))
* **cursor:** add task workflow docs and code style guidelines; remove legacy rules file ([217a4b1](https://github.com/korchasa/flowai/commit/217a4b1029da30eb92da10c5ce54254698d33ae2))
* delete CLAUDE.md ([0f4af28](https://github.com/korchasa/flowai/commit/0f4af283041a32cdbd7d96837a8f8256b22b13a8))
* enhance ides-difference documentation with dedicated AI ignore files and migration options for Claude Code ([3bf995e](https://github.com/korchasa/flowai/commit/3bf995e107c1e94ad97e00a1dd0a120d0634fb09))
* enhance README and AGENTS.md with developer workflow and agent reference ([b8b2333](https://github.com/korchasa/flowai/commit/b8b23338c44223623a1e4ad8ba43af5fbaf3a448))
* enhance README with comprehensive component lists and fixes ([231f8dc](https://github.com/korchasa/flowai/commit/231f8dcad37590d3ac52a86818e05de7dcd2f85b))
* enhance task planning guidelines in task-plan-with-qa.md ([2e01804](https://github.com/korchasa/flowai/commit/2e01804ae23c5f85c1764b35abecdd66875098da))
* enhance task-execute.md for improved clarity and consistency ([c5ef2ab](https://github.com/korchasa/flowai/commit/c5ef2ab06e207c05d49a15593e5d053c75159f72))
* expand documentation philosophy in README and update SRS ([1fbd6f9](https://github.com/korchasa/flowai/commit/1fbd6f994d705127bcb12d5ef42f33422ddb376b))
* expand GIT_PAGER examples in RULE.md ([e0ce7f5](https://github.com/korchasa/flowai/commit/e0ce7f5c98d439bccd650700f37652eb3e2de6c1))
* expand IDE hooks comparison and add contributor dev setup to README ([6794600](https://github.com/korchasa/flowai/commit/67946003e46c2af679417c2b2d87d06b20c87448))
* **framework:** add automation pack to AGENTS.md packs list ([58ba3fe](https://github.com/korchasa/flowai/commit/58ba3fec6c95f2abde645a61926d5b9d9ea9ebc0))
* **ides-difference:** add OpenAI Codex CLI data across all comparison sections ([ad71e7b](https://github.com/korchasa/flowai/commit/ad71e7b0374b570f8a67b61871fceddd4f774f15))
* **ides:** add session/conversation history storage comparison ([1930a92](https://github.com/korchasa/flowai/commit/1930a92110e7200d214b3218f04d8fd7f5a1de2c))
* **maintenance:** fix typo in todo_write tool name ([ca64313](https://github.com/korchasa/flowai/commit/ca64313dfae1f50a09737dac18b71247b8ede4bb))
* **maintenance:** remove explicit whiteboard.md filename references ([3296c6a](https://github.com/korchasa/flowai/commit/3296c6abb56fc6b73c9c392ef321acf4e8e0cc15))
* mark af-reflect as benchmarked in SRS ([0fa6b03](https://github.com/korchasa/flowai/commit/0fa6b03ad50890107e236e599ba4bacc475e294f))
* mark FR-14/15/16 criteria as done with evidence, clean up settings.json ([a7d60f4](https://github.com/korchasa/flowai/commit/a7d60f4ca3d83e89680dea72555414b38664e9b3))
* merge RND control primitives data into ides-difference.md and remove source ([b3c4960](https://github.com/korchasa/flowai/commit/b3c49601fba9da7605845d17d3a96a1ebac0e355))
* overhaul prompt engineering guides for instant and reasoning models ([a964437](https://github.com/korchasa/flowai/commit/a96443724975ecc646754372b8b8ce6fed8d6728))
* **readme:** simplify README description to refer to Cursor rules ([9bcb414](https://github.com/korchasa/flowai/commit/9bcb4146569de680d4fdb8e0a0a86ed6460c28f1))
* refine control primitives comparison documentation ([52025d5](https://github.com/korchasa/flowai/commit/52025d5615a7c4fe7fb644ffbf38194f6c94c1b8))
* refine task planning guidelines in task-plan-with-qa.md ([cc20c10](https://github.com/korchasa/flowai/commit/cc20c10fce285e6d029d04910db02ccb8a043e81))
* refresh IDE differences with footnotes and new sections ([a3dcb29](https://github.com/korchasa/flowai/commit/a3dcb2936eb493e8c9704f5ec35f49b187db7d10))
* reinforce GIT_PAGER usage in RULE.md ([62b134d](https://github.com/korchasa/flowai/commit/62b134d53dcf0db182f3d1c145e57d48f7c7842f))
* remove duplicate build-in-ide-tools.md (data already in ides-difference.md) ([3c2b305](https://github.com/korchasa/flowai/commit/3c2b305d1fbf804f3fff5d762acc403fdcf3ba4b))
* remove interactive clarification requirement and AskQuestion tool references ([0c3acf1](https://github.com/korchasa/flowai/commit/0c3acf11bbfc9987a7a92655cc9e175435cff805))
* remove obsolete RnD documents ([10f68e2](https://github.com/korchasa/flowai/commit/10f68e238b090eede02dba3754a8e883c14d75ef))
* remove outdated task planning guidelines from task-plan-with-qa.md ([3c89134](https://github.com/korchasa/flowai/commit/3c89134477f73086425b9d7b9b17d5fbc1202783))
* remove Russian language requirement from howto-write-in-informational-style and adjust task-review guidance to drop language constraint and revise negative-aspects wording ([45495aa](https://github.com/korchasa/flowai/commit/45495aa12ca575df3d60ca818d3be7f0ad960b2a))
* rename "Steps" section to "Todo List" in all command docs ([905b24d](https://github.com/korchasa/flowai/commit/905b24d6cae20a217c10893b32f65f7b906ad2ec))
* rename FR IDs from numeric to mnemonic format across codebase ([59251b6](https://github.com/korchasa/flowai/commit/59251b6c7bdc2c45507b185aac8f1620b2cb5dab))
* rename FR IDs from numeric to mnemonic format across codebase ([3ee77c7](https://github.com/korchasa/flowai/commit/3ee77c7be386c6b3db3f00c5fa61ea166c4fbd51))
* reorganize R&D documents and add new research notes ([3caad71](https://github.com/korchasa/flowai/commit/3caad71727ddb078fa4767acf25adba0481a863f))
* **requirements:** add FR-8 af-init, update FR-3/FR-6 status ([d16a22a](https://github.com/korchasa/flowai/commit/d16a22a0dc518bc4a1f8ec0b71c7622ac33f6081))
* **requirements:** mark FR-20.1–FR-20.11 as completed with evidence ([43048b2](https://github.com/korchasa/flowai/commit/43048b2a1d45e5f8f686c51bcd8090b4469c8085))
* resolve 7 contradictions across SRS, SDS, and AGENTS.md ([02b2116](https://github.com/korchasa/flowai/commit/02b2116dcc929da8850c897d381fc64e04e64d02))
* revise task-create-command documentation for clarity and structure ([82d1653](https://github.com/korchasa/flowai/commit/82d1653349d19d991031a16ac45c113bfc96b2ee))
* rewrite README with Assisted Engineering paradigm and multi-IDE focus ([54c9fcf](https://github.com/korchasa/flowai/commit/54c9fcf595bda4875eee701e24b9f2df9c8275ef))
* **rnd:** add Claude Code CLI feature analysis ([d510616](https://github.com/korchasa/flowai/commit/d5106165d5eb4f21a57233c5dfbb2feb3948bf1e))
* **rnd:** add Cursor subagent path to Custom Agents comparison ([7c795de](https://github.com/korchasa/flowai/commit/7c795debc928e06ad0b68e72601fa34ac45f3e13))
* **rnd:** add Hyperagents paper practical conclusions with evidence ([d7b9325](https://github.com/korchasa/flowai/commit/d7b93252d96b446a04537d14bf84eed74fdd104c))
* **rnd:** add superpowers plugin analysis ([2cbe489](https://github.com/korchasa/flowai/commit/2cbe48944e286fee7553889a972de01484c10a6a))
* **rnd:** drop outdated rnd notes ([3039037](https://github.com/korchasa/flowai/commit/3039037083202fd8c7cadb547e619a5b91e101f0))
* simplify CODE STYLE RULES for TypeScript ([c21dcc7](https://github.com/korchasa/flowai/commit/c21dcc7b1f45d4d75e6e0715be7e6c09b79281b1))
* **spec:** add draft spec for skill versioning feature ([24c3100](https://github.com/korchasa/flowai/commit/24c3100666e5632038447000eae1548885164169))
* **spec:** add skill versioning specification ([7996942](https://github.com/korchasa/flowai/commit/7996942e6069bafcf89d20db4aacec7c4d6d5f06))
* standardize Key Principles bullets in README with renamed categories (Stages, Rules, Documentation, Project Maintenance, Howto) ([e5405a6](https://github.com/korchasa/flowai/commit/e5405a6a9a83891558347075eaff0e80b4675ac3))
* sync documentation with current command set and workflows ([892eb45](https://github.com/korchasa/flowai/commit/892eb45e53772b52843e9698b404ba58a8bb1d3e))
* sync documentation with new commands ([0c0d4c7](https://github.com/korchasa/flowai/commit/0c0d4c76c6907a6fd8b95afbc53c96b2eb9b620a))
* **task-build-claude-md:** add manual execution restrictions and checklist to CLAUDE.md build guidance ([22b3db2](https://github.com/korchasa/flowai/commit/22b3db283d42c178ce383ba1d56ec33a211fbd37))
* **task-plan:** improve task planning workflow ([034f6e5](https://github.com/korchasa/flowai/commit/034f6e5cb812e51a1b80f36a00b35b10ccade8f8))
* update AGENTS.md generation instructions and checklist ([6b77f2f](https://github.com/korchasa/flowai/commit/6b77f2f3d7520d40441805474a4c0d25057bf366))
* update AGENTS.md with planning rules and dev commands ([b0fff37](https://github.com/korchasa/flowai/commit/b0fff37995b485e9f935f86b89498194cedec9f9))
* update available skills and commands in README ([39d7688](https://github.com/korchasa/flowai/commit/39d7688c9920cb8d9e81cabbb2587c1edc6335cc))
* update command list and count in project documentation ([4c4991d](https://github.com/korchasa/flowai/commit/4c4991dccb4890a23fef27b98453196215b81ec6))
* update command listings and remove references to non-existent run.ts ([0208b38](https://github.com/korchasa/flowai/commit/0208b38fb6e9772231b48deb566eafa5ed019f5b))
* update command references in design and README ([ce3597c](https://github.com/korchasa/flowai/commit/ce3597cebcc02aa0009dbc50c6614f92e8ccfa59))
* update control primitives comparison for cursor rules ([e0087fb](https://github.com/korchasa/flowai/commit/e0087fb25d9871b3c4455717e150d73e122e5b1e))
* update documentation guidelines in RULE.md ([81ec4b4](https://github.com/korchasa/flowai/commit/81ec4b4f95440231dfbfd2469c3e1a896db97f71))
* update FR-8, FR-10.8, FR-15.3, FR-16.3 statuses based on implementation audit ([9a16bda](https://github.com/korchasa/flowai/commit/9a16bda55a181b16a0d6b61f9b1bdf61a28249e4))
* update guide counts in requirements and design ([ce49029](https://github.com/korchasa/flowai/commit/ce49029722eb89d85d2674ba5b6d8ae1a43826cf))
* update IDE comparison — add plugin systems, remove Codex/Antigravity ([e395cdf](https://github.com/korchasa/flowai/commit/e395cdff5857fd93e30c40a57aab67a8289719ff))
* update IDE differences with Cursor Agent CLI findings and Claude Code details ([52400e0](https://github.com/korchasa/flowai/commit/52400e0e104a4a964acb3465fc83da1d9bf03d7e))
* update ides-difference and whiteboard ([f1d7e4d](https://github.com/korchasa/flowai/commit/f1d7e4d95587cd92373338eb5f0aa0048d090624))
* update planning commands and related documentation ([b53989c](https://github.com/korchasa/flowai/commit/b53989c3411c1ac6b4b75151bee7a5ecee2d6cf9))
* update project rules and readme ([dec2feb](https://github.com/korchasa/flowai/commit/dec2feb6fa47ec05bd715304a88ec8cc791abc83))
* update README and requirements for post-0.3.2 changes ([a757823](https://github.com/korchasa/flowai/commit/a757823323d6ced644379f93382776ef0085ef4a))
* update README for monorepo structure ([0c42c67](https://github.com/korchasa/flowai/commit/0c42c67fb96a095d3e65eb9f18db46ec8a413aee))
* update README to reflect pack system, add to doc hierarchy ([a9b3978](https://github.com/korchasa/flowai/commit/a9b3978891a0d62c24bb3f8c0cae9d42268365d0))
* update RULE.md to allow user language for notes ([5f9064b](https://github.com/korchasa/flowai/commit/5f9064b0e1618e054e5ed98d98a7477d76cd785c))
* update RULE.md to enforce GIT_PAGER usage ([2a8a563](https://github.com/korchasa/flowai/commit/2a8a563315da9271a93ce113b03fd2e627672ac2))
* update SDS with traceability model and agent name corrections ([16b8307](https://github.com/korchasa/flowai/commit/16b8307b71a283013a4c89530e2218d827225e63))
* update SDS with traceability model and agent name corrections ([f80fad1](https://github.com/korchasa/flowai/commit/f80fad1455e294575fbb31ca8bcaa154977241e4))
* update SRS and SDS for af-init and dev commands configuration ([82e31fc](https://github.com/korchasa/flowai/commit/82e31fc2c8d7901bc609ad13c56378112a14a977))
* update SRS format with requirement numbering and acceptance criteria structure ([443f92a](https://github.com/korchasa/flowai/commit/443f92aa5389e5b49954f13af60852f840e561a6))
* update SRS/SDS and add product vision ([b464e81](https://github.com/korchasa/flowai/commit/b464e81f9be6e52c8aa19ee2fa50b553ac5f9917))
* update SRS/SDS for single AGENTS.md architecture ([4b4a905](https://github.com/korchasa/flowai/commit/4b4a905cbce295f92e2d47637d4f56d3b51a741b))
* update task planning guidelines in task-plan.md ([c7b7772](https://github.com/korchasa/flowai/commit/c7b7772554426e5b79d10eb5b5909ddddd636614))
* update task-answer documentation for clarity and response handling ([0f63f49](https://github.com/korchasa/flowai/commit/0f63f49555c60ca4a5872d3c85f6a90a06762b24))
* update task-check-analyze and task-generate-agents command documentation ([ed35c23](https://github.com/korchasa/flowai/commit/ed35c236fd621cadd657dc0c825dde66fa36771a))
* update task-commit.md to enforce GIT_PAGER usage ([3684c1f](https://github.com/korchasa/flowai/commit/3684c1f921edad9f99e27bdbb0a4b5c2d5f4fa34))
* update task-execute.md to clarify documentation requirements ([76a5171](https://github.com/korchasa/flowai/commit/76a51713399f7ff54aca5af5db1c3c411a8686da))
* update TS strict code style rules to emphasize pure functions and immutability ([18f5710](https://github.com/korchasa/flowai/commit/18f57108fa80f2050512a299d67a176c6e463d1a))
* update whiteboard — ai-skel-ts removed from framework ([4a87a0f](https://github.com/korchasa/flowai/commit/4a87a0ff887e7d3c444586645ede21c909ea97c8))
* update whiteboard — P4 resolved ([c90b4d1](https://github.com/korchasa/flowai/commit/c90b4d17b67e6fc0608b8c44b805e5bdd4c85156))
* update whiteboard — P5 resolved ([2fca5ca](https://github.com/korchasa/flowai/commit/2fca5caaaaac8994ffbb0559b62b0ca09183740a))
* update whiteboard — P6 partially resolved ([4746643](https://github.com/korchasa/flowai/commit/474664321ea3d43454a04d63aaeb01362afe19f4))
* update whiteboard with deep research skill redesign plan ([d08fa20](https://github.com/korchasa/flowai/commit/d08fa200edc7ccb9165085721af5042e65eb089d))
* update whiteboard with packs plan, add plugin bundles comparison, remove stale spec ([bac6946](https://github.com/korchasa/flowai/commit/bac69460256f5c785138060af351c56d461752cd))
* **versioning:** add draft spec for per-skill semantic versioning ([4f95fe7](https://github.com/korchasa/flowai/commit/4f95fe76bfb9817c09aae77d5d7d6d6b76f0f038))


### Tests

* **af-init:** add idempotency benchmark scenario ([f24edaf](https://github.com/korchasa/flowai/commit/f24edaf687c71c41261e6548725fec5661061a63))
* **bench:** add adapt-all benchmark for full primitive adaptation ([c466f6f](https://github.com/korchasa/flowai/commit/c466f6f875174c18a1fd6df760c15b9a27dd60c9))
* **bench:** add af-init benchmarks and fix runner ([fc90452](https://github.com/korchasa/flowai/commit/fc90452b388a2196e71b3866fa64081257ba6fe1))
* **benchmarks:** add auto-docs scenarios and .flowai.yaml config ([2bc7fdb](https://github.com/korchasa/flowai/commit/2bc7fdbf0e038d96e26c7307bcae459346b645d8))
* **cli:** add commands field to FlowConfig fixtures in main_test ([46c43cc](https://github.com/korchasa/flowai/commit/46c43cc5c1b2c306a85dfe15a722185187eff155))
* **flow-review-and-commit:** add suggest-reflect benchmark scenarios ([83b00a9](https://github.com/korchasa/flowai/commit/83b00a9714c013136d23ffa8d846a723686fe37b))
* migrate benchmarks and skills to single AGENTS.md ([fe3624b](https://github.com/korchasa/flowai/commit/fe3624b21c633a1f0119c9a680a36bfc0ddf640a))


### Code Refactoring

* adapt trace generator to tasks.guru style and colors ([8590369](https://github.com/korchasa/flowai/commit/85903695892c7c1e733e8411da3dd8a4626f1dd8))
* add flowai- prefix to all framework hooks and agents ([ff68b45](https://github.com/korchasa/flowai/commit/ff68b4590a817e4f8a3f5dcaa73acb5b1ec71907))
* **af-commit:** simplify atomic commit rules for logical grouping ([bee11e6](https://github.com/korchasa/flowai/commit/bee11e6a08c86747139e0702e2bd35446e33c275))
* **af-commit:** update commit rules and instructions ([410140e](https://github.com/korchasa/flowai/commit/410140e5238b96a78e89b26c70b2940c93935655))
* **af-plan:** deduplicate planning rules, reference AGENTS.md ([cc5cabd](https://github.com/korchasa/flowai/commit/cc5cabde74de02552bd696e506cd87fd9a70d011))
* **agent:** restrict flowai-skill-adapter to Bash-only tools ([c651385](https://github.com/korchasa/flowai/commit/c651385ab48d982a9fd122b9fcf183125987ce70))
* **agents:** remove explicit model declarations from agent frontmatter ([db909cc](https://github.com/korchasa/flowai/commit/db909ccfd114540f36c57d3425dcf2ac4db2cb47))
* **agents:** restructure to per-IDE subdirs with frontmatter validation ([8684dbb](https://github.com/korchasa/flowai/commit/8684dbb71f71d9d450b8540332fc8da27fd14894))
* **agents:** update flow-skill-executor ([8f15742](https://github.com/korchasa/flowai/commit/8f15742a5d591f657227b6d89794f4da83bd0ade))
* **benchmarks:** expand benchmark coverage and compress docs to reference benchmarks ([2f6cdd0](https://github.com/korchasa/flowai/commit/2f6cdd07a44bbf0947a442fae42459cd4c5e0ce4))
* **benchmarks:** improve judge evidence, fix score calculation, add safety ([4b3b547](https://github.com/korchasa/flowai/commit/4b3b5474c43a6490c27c53b102609ec8b5c7e49c))
* **benchmarks:** migrate to @bench/ import map and clean up checklist types ([824c363](https://github.com/korchasa/flowai/commit/824c3636e27cb211667db77320ad90bb19f16b37))
* **benchmarks:** require agentsTemplateVars, remove legacy agentsMarkdown ([d46ca49](https://github.com/korchasa/flowai/commit/d46ca49ebc94ef322596b4cecf5e0b31ae4f3fde))
* **benchmarks:** split trace.ts into modular architecture ([bf9eb68](https://github.com/korchasa/flowai/commit/bf9eb686ee9f043fdd1bb0c5cb8eba1f1c5eba88))
* **catalog:** remove flow-execute and flow-plan agents ([8162464](https://github.com/korchasa/flowai/commit/8162464265cb46c0ebc6b29263394c345027e10d))
* **catalog:** remove flow-skill-debug-by-playwright ([c2d338d](https://github.com/korchasa/flowai/commit/c2d338dbcc43360e7530e411aef137df21799150))
* **catalog:** update flow-do, flow-engineer-subagent, flow-execute, flow-auto skills ([a8599b5](https://github.com/korchasa/flowai/commit/a8599b5ca9a0d24216a44b767c482571a933f081))
* **catalog:** update flow-init skill and AGENTS template ([e583524](https://github.com/korchasa/flowai/commit/e583524296d121f4d822c91dd1d760b2b5829e43))
* **catalog:** update flow-maintenance and flow-reflect skills ([765eba9](https://github.com/korchasa/flowai/commit/765eba96b3cc223d6818622130c4dfb117715de9))
* **catalog:** update flow-skill guides ([7fd2976](https://github.com/korchasa/flowai/commit/7fd2976ae6dcc11adc20629ab6377923c47ccab1))
* **cli:** extract local sync into standalone deno task ([cf13de9](https://github.com/korchasa/flowai/commit/cf13de94d47a324d537ba12de7032647b6ccb82d))
* **cli:** split sync.ts god object into focused modules, fix docs ([0ee0fd2](https://github.com/korchasa/flowai/commit/0ee0fd22f7dbfb8576f190fd60fdb42d52c28edf))
* co-locate benchmarks with skills (FR-7.1) ([f704102](https://github.com/korchasa/flowai/commit/f704102bd599770b79f23926c009fec19d083f6b))
* **commands:** consolidate planning workflows and enhance GODS framework ([14a4afa](https://github.com/korchasa/flowai/commit/14a4afabaddc66226163d529d529ab208891f0b5))
* **commands:** drop task prefix from command files ([8ca231b](https://github.com/korchasa/flowai/commit/8ca231b9c35c736c3c2a6f705e497aa09b447613))
* **commands:** integrate BED-LLM algorithm details into workflow steps ([e9664e0](https://github.com/korchasa/flowai/commit/e9664e0c464896522e821b1dbd2fe6424b6fce50))
* **commands:** remove AskQuestion tool references ([730f2c4](https://github.com/korchasa/flowai/commit/730f2c4c56b7d56da062bbb2feca6a4499f9e1d9))
* **commands:** remove plan-and-execute command ([4c7b591](https://github.com/korchasa/flowai/commit/4c7b5914569bebf6e3eee4e07479af2fe83020a6))
* **commands:** remove unused command files and update documentation ([7285577](https://github.com/korchasa/flowai/commit/72855774b208b163700dc83e0a81c6924aec4fc2))
* **commands:** rename alpha-task-build-claude-md to task-build-agents-md ([3407e1a](https://github.com/korchasa/flowai/commit/3407e1a8ecb41a38c8c368ed113f5d2732855284))
* **commands:** rename validation checklist to verification ([8e55e48](https://github.com/korchasa/flowai/commit/8e55e4872fd53fec8d7f5bbeec8e7ebe48f1d182))
* **commands:** reorganize investigation and analysis workflows ([7238aab](https://github.com/korchasa/flowai/commit/7238aab0f07ed6db9e50ed4225ffe128746da229))
* **core:** remove flowai-executor agent ([7b133a3](https://github.com/korchasa/flowai/commit/7b133a3ae7366885648a74589f6a91e603a5398a))
* **cursor:** convert GODS rule to how-to guide ([673c88d](https://github.com/korchasa/flowai/commit/673c88d3698c24a5c1574ee8f89846ca53fda824))
* **devcontainer-skill:** replace Keychain auth-forwarding with fully manual auth policy ([0ba0f89](https://github.com/korchasa/flowai/commit/0ba0f89ce97bb4b447e2daf5403e824082799483))
* **devcontainer:** align project config with new Auth Policy and SKILL.md rules ([e670d62](https://github.com/korchasa/flowai/commit/e670d6253126498a82af3d3a66de98c497da0a3f))
* **docs:** remove standalone vision.md, consolidate into AGENTS.md ([c1e2dfc](https://github.com/korchasa/flowai/commit/c1e2dfcaa4fa1124cbf8f99ce26e57a57fff661f))
* extract experiments subsystem to flowai-experiments repo ([b3b20e9](https://github.com/korchasa/flowai/commit/b3b20e9ec43dbf7c83a5d51bd1c9f83dfdd436e7))
* **extract-claude-code-prompt:** support JS bundles and add helper scripts ([398bbe6](https://github.com/korchasa/flowai/commit/398bbe62c618c8b82d65ab1e91633e22a56a98ea))
* **flow-init:** make TDD commands in AGENTS.template generic ([8e9ab34](https://github.com/korchasa/flowai/commit/8e9ab34e089b002acb79faed1c3e99c7b2b8c004))
* **flow-init:** merge analyze/inventory/verify into single script output ([f77ea17](https://github.com/korchasa/flowai/commit/f77ea1723bbc53c8f6700d57210511cef3decda2))
* **flow-init:** replace manifest-driven generation with agent-native approach ([f7f6a07](https://github.com/korchasa/flowai/commit/f7f6a079305407a4eaf618ed6140b3ab897ed4e3))
* **flowai-maintenance:** deliver findings inline instead of saving to task file ([c4e0a8a](https://github.com/korchasa/flowai/commit/c4e0a8ab4ddc3070d0199e8c861eb44506054b07))
* **framework:** merge three AGENTS.md templates into one ([598cf82](https://github.com/korchasa/flowai/commit/598cf8203871ae1b85de78a2d903d6aca90121bf))
* **framework:** remove adapted frontmatter field ([a68fd1b](https://github.com/korchasa/flowai/commit/a68fd1bde4b839d33a70663e809f1f0bafcf9d25))
* **framework:** remove flow-skill-ai-skel-ts (moved to ai-skel-ts library) ([fa261d5](https://github.com/korchasa/flowai/commit/fa261d5bb3d233e980da0787454e129e2124b4e1))
* **framework:** split commands from skills into sibling dirs ([9da6089](https://github.com/korchasa/flowai/commit/9da608954a2a7e6a6fdf50dd4268bebbd71b0636))
* **install:** remove shell bootstrap and fix process hang on exit ([8cad430](https://github.com/korchasa/flowai/commit/8cad430f7d8a999c6874f6db0a15a95bd7193288))
* merge flow-cli submodule into monorepo ([eb6d983](https://github.com/korchasa/flowai/commit/eb6d9836023e7e10b837136fa202726e4a34bbe1))
* **pipeline:** add flowai- prefix to all pipeline pack primitives ([84ee35f](https://github.com/korchasa/flowai/commit/84ee35f085855be5973391558ed45777e51d3507))
* **pipeline:** rename .flow/ to .flowai/ and move engineer-pipeline skill ([40fb00f](https://github.com/korchasa/flowai/commit/40fb00fcd2e3cd46bcd11545d4acf333b77d9eb4))
* **pipeline:** rename automation→pipeline pack, inline PM into orchestrator, fix test-fitting in benchmarks ([f30fd9a](https://github.com/korchasa/flowai/commit/f30fd9a1f44fec9ffac3d1f6c9bdab4860e606ff))
* **project:** reorganize file structure into .cursor/ directories ([8b46177](https://github.com/korchasa/flowai/commit/8b46177de97a71f3a7690b2b1174a53837993a24))
* reclassify skill types — engineer→skill, setup→setup-agent ([ff1b347](https://github.com/korchasa/flowai/commit/ff1b347c79f9e6fef07df744478cd2687b034cd5))
* remove flowai-session-init-docs hook and sessionDocs config ([ad526bd](https://github.com/korchasa/flowai/commit/ad526bdececba156230eab2249f4984fc6e481ab))
* remove flowai-session-init-docs hook and sessionDocs config ([0e01977](https://github.com/korchasa/flowai/commit/0e0197786becaa6b84dda0a76b092b0aad8bff72))
* remove lint-on-write and test-before-commit from framework hooks ([487f4dc](https://github.com/korchasa/flowai/commit/487f4dc813066f48fe9e05c45007444bd8a1a279))
* remove lint-on-write and test-before-commit from framework hooks ([2ebe66e](https://github.com/korchasa/flowai/commit/2ebe66e3ce592e21276c1835dda95b1cf789e2d7))
* remove pipeline pack and all references ([1b2004a](https://github.com/korchasa/flowai/commit/1b2004a0bd9cc83a3f381ebcfc64f67d815eeeea))
* remove settings.json to simplify configuration ([f73499b](https://github.com/korchasa/flowai/commit/f73499b0aa7488bf1984f847cdb8d690467a94d0))
* rename af-* prefix to flow-* ([da1e32b](https://github.com/korchasa/flowai/commit/da1e32b2ab7e84a6fba9e470fc5071e9f14058dd))
* rename agents to flow-* convention and update references ([91023e2](https://github.com/korchasa/flowai/commit/91023e2799d3619061e95fd2069fb810c255eb21))
* rename AssistFlow to flowai across the project ([a4ec268](https://github.com/korchasa/flowai/commit/a4ec26892799004667c246b0bf6377a6999ce091))
* rename catalog/ to framework/ ([f6ab187](https://github.com/korchasa/flowai/commit/f6ab1876a070aa6391acaf3433cdf878a2970963))
* rename create-deno-scripts command to create-scripts ([649ccd4](https://github.com/korchasa/flowai/commit/649ccd4f089aa1909cdf5b780a85aa6a5f0e7da5))
* rename Deno skills to follow flow-skill-* convention ([01d8ca8](https://github.com/korchasa/flowai/commit/01d8ca8161ec64998b3a9e517ef309ec078cb0d9))
* rename flow-cli → flowai ([218bdc5](https://github.com/korchasa/flowai/commit/218bdc5f2c21a50b9ea0579a8f7acc622348e1d6))
* rename test files to Deno _test.ts convention ([8cc402f](https://github.com/korchasa/flowai/commit/8cc402f3b73b8f0e0bb1d8e335b03df3e97f2af0))
* rename whiteboards to tasks, flowai-spec to flowai-epic ([64f8f8f](https://github.com/korchasa/flowai/commit/64f8f8f94170f8bbfde2c6740a5577da83d5929a))
* replace flow-skill-configure-strict-typescript with setup-code-style ([7938015](https://github.com/korchasa/flowai/commit/7938015af66ee825781f95bf21dd998f3a1a30f9))
* replace session-start doc reading with per-skill lazy SRS/SDS instructions ([edd64d3](https://github.com/korchasa/flowai/commit/edd64d344f87085626d668db6c9ebefadbfda78f))
* **rules:** migrate .mdc files to directory-based RULE.md structure ([be73683](https://github.com/korchasa/flowai/commit/be73683abbd9aa3a44fab4d251ae35b7d1c4d261))
* **rules:** remove iOS-specific requirements from main-example rule ([b901ab4](https://github.com/korchasa/flowai/commit/b901ab45d0d2137738f88c36a276ca1b3fbcaabf))
* **scripts/benchmarks:** remove three-template runner branches ([0f5f754](https://github.com/korchasa/flowai/commit/0f5f7541864000390a06ddc9ef36059c229ae2c4))
* simplify .gitignore by consolidating .claude entries ([a593022](https://github.com/korchasa/flowai/commit/a5930228b147d88ba02f6426cf88259230d50911))
* **skill:** make extract-claude-code-prompt binary-only and external ([b1cc937](https://github.com/korchasa/flowai/commit/b1cc93715498b09f1eb7ae55a5552f3ee72cc871))
* **skills:** generalize task management tool description ([1754223](https://github.com/korchasa/flowai/commit/17542235b7639056f451f667d6644129b765f9be))
* **skills:** make flowai-init/flowai-update stack-agnostic for command configuration ([abdea22](https://github.com/korchasa/flowai/commit/abdea229adf4b188d566737befc69a3276271ae4))
* **skills:** remove flow-do and flow-execute, superseded by AGENTS.md rules ([c8fde03](https://github.com/korchasa/flowai/commit/c8fde033a67f5b1f6e01abdd5c25587e6481bfd5))
* **skills:** remove obsolete flow-auto and flow-convert-cursor-to-claude skills ([d55f608](https://github.com/korchasa/flowai/commit/d55f60894401c769e8074efb59a5e99358232de3))
* **skills:** rename flow-skill-manage-github-tickets-by-mcp → flow-skill-manage-github-tickets ([54553c3](https://github.com/korchasa/flowai/commit/54553c319dd430bcb5e992cfcf1cdbe01b56489d))
* **skills:** rename flow-skill-playwright-cli → flow-skill-browser-automation ([8e2ba57](https://github.com/korchasa/flowai/commit/8e2ba5792e3e1c5fdbb75fd63606ea8ce863b4a2))
* streamline task-create-command.md for clarity and structure ([c806078](https://github.com/korchasa/flowai/commit/c806078f49f42ffaf2d67afb95c3c2b1af53d62a))
* **task-link:** create per-item symlinks from .dev/ and framework/ into IDE dirs ([b3e7c66](https://github.com/korchasa/flowai/commit/b3e7c66981fcb860512702b422eabdf243f2e8a0))
* update do command steps for clarity and verification ([cf48c4c](https://github.com/korchasa/flowai/commit/cf48c4c3bb2edf29a62a6cc7b20e34e42ca2a914))
* update fix attempt rules to use 5-why analysis ([7ce1578](https://github.com/korchasa/flowai/commit/7ce15785f937abc39c87f6406ac4f0a1ebe36d8a))


### Styles

* **agents:** normalize markdown formatting in agent definitions ([b1bc8d1](https://github.com/korchasa/flowai/commit/b1bc8d1ece5b9a489ed20b1f0866063e8e31c720))
* apply deno fmt formatting ([d6753be](https://github.com/korchasa/flowai/commit/d6753bec8f2bfe689bc054e8dbd4dc41e2967a14))
* **benchmarks:** apply deno fmt formatting ([5e4d78d](https://github.com/korchasa/flowai/commit/5e4d78ddfb317936c46d11f70a98842b1d05406c))
* **benchmarks:** fix quote consistency in consolidate scenario ([3b8d006](https://github.com/korchasa/flowai/commit/3b8d006f800ecf9a387451aca5d134dd780589f0))
* **cli:** apply deno fmt to hooks.ts and migrate.ts ([6f8dd80](https://github.com/korchasa/flowai/commit/6f8dd805de856540f39ec0a721c589760a715e44))
* **cli:** fix formatting after merge conflict resolution ([ed79a16](https://github.com/korchasa/flowai/commit/ed79a16e90b596b4893e81165ebc2d5d5f91877b))
* **cursor:** add dependency injection rules for TypeScript classes ([e388495](https://github.com/korchasa/flowai/commit/e38849505fd91190b351563d48cc247882500d64))
* **cursor:** unify headings and formatting in rules and commands ([f6eedc5](https://github.com/korchasa/flowai/commit/f6eedc5be477f69ecc409f9fc061ffb3d2189c01))
* fix trailing whitespace in deno-cli skill ([b1ba46c](https://github.com/korchasa/flowai/commit/b1ba46c6ceff064af92e8bd01fa59266bc1b07bf))
* format benchmark code ([0136679](https://github.com/korchasa/flowai/commit/0136679876e3bc161e21ebafb9fb25685f578faa))
* format cursor skills and agents documentation ([8dc8693](https://github.com/korchasa/flowai/commit/8dc869338c0b2c0dcbea1620028d1d14db63b3d4))
* reformat HTML assets for current Deno fmt rules ([d70d0e4](https://github.com/korchasa/flowai/commit/d70d0e4e422408f24a4391afcc26bdad81e5a17c))
* reformat HTML assets for Deno 2.7.11 fmt rules ([58aec09](https://github.com/korchasa/flowai/commit/58aec0920bbf386f6f381c04df3446a0ac54de7e))
* remove backticks from todo_write in SKILL.md files ([4e62f0d](https://github.com/korchasa/flowai/commit/4e62f0d908ecdfce3857640d4209755400ebe4cb))
* remove emojis from benchmark writing skill ([f72e456](https://github.com/korchasa/flowai/commit/f72e4563ac51d753f85fdf0fc6228a0e8ac90404))
* sync .claude/ from framework and apply formatting fixes ([bec1efb](https://github.com/korchasa/flowai/commit/bec1efbcde39f19cbb59549447fc19b5268d7cc9))


### Chores

* add dev agents/skills, cleanup stale hook references ([4f89652](https://github.com/korchasa/flowai/commit/4f896520863809fcfbc6f80cb663fdfe6947f473))
* add session-init-docs hook config, format memory files ([2bd090c](https://github.com/korchasa/flowai/commit/2bd090cd67a1e490d949877b2504cadae0810e74))
* add worktrees configuration ([985a756](https://github.com/korchasa/flowai/commit/985a75672783c4022109a1c161d4616a7d084400))
* **benchmarks:** tune scenario timeouts, interactive mode, and params ([cfc7031](https://github.com/korchasa/flowai/commit/cfc703179b561d6ec739ad395026ce005589d98b))
* cleanup obsolete rules and update task command instructions ([6034fca](https://github.com/korchasa/flowai/commit/6034fca04ca56796ac5349f842468025e3e8649e))
* **commands:** move build CLAUDE to alpha draft ([107cdfe](https://github.com/korchasa/flowai/commit/107cdfec04029fdb868d0e6fe7652caf9e4dfbb7))
* configure sessionDocs for session-init-docs hook ([b8ef50f](https://github.com/korchasa/flowai/commit/b8ef50fa584fb462b806159db1408ddc82b354e8))
* configure sessionDocs for session-init-docs hook ([6796908](https://github.com/korchasa/flowai/commit/6796908beb3b1de9c015c1b4f50b7a9c759213d2))
* **cursor:** update commands and add Dockerfile rules ([773c1d1](https://github.com/korchasa/flowai/commit/773c1d18be321c504786a8769690dfbebaccc46b))
* **framework:** update flowai framework ([a5ab3d6](https://github.com/korchasa/flowai/commit/a5ab3d6f15859a6bb275fa0ba7429aeb42253066))
* **framework:** update flowai framework ([6f9d2c9](https://github.com/korchasa/flowai/commit/6f9d2c9de3b0dc055e6658504baad39c53f18442))
* **framework:** update flowai framework ([7421bc6](https://github.com/korchasa/flowai/commit/7421bc6950ee4ad375bfa657fe060c4b8d0a4af5))
* **framework:** update flowai framework ([7cd006f](https://github.com/korchasa/flowai/commit/7cd006f55db7b905485a2dcb0c2447aae41723f2))
* **framework:** update flowai framework to 0.4.18 ([7af3b2f](https://github.com/korchasa/flowai/commit/7af3b2f6b742da38c9be2bba8d93deed68098a03))
* gitignore pipeline runs and update flowai config ([48807b4](https://github.com/korchasa/flowai/commit/48807b443b677d1daf43ee00d25d7e766e6f19b0))
* maintenance sweep — refactor trace.ts, fix design.md, add AGENTS.md and JSDoc ([db8f09c](https://github.com/korchasa/flowai/commit/db8f09cf917098faab49bb086fabdd269eaea734))
* **release:** 0.3.0 ([c30b32d](https://github.com/korchasa/flowai/commit/c30b32d76d2bcebbe3f8334836ae05cb4f3b0033))
* **release:** 0.3.1 ([bde8398](https://github.com/korchasa/flowai/commit/bde83987a6af4f654734fde305b9073fec72d3d0))
* **release:** 0.3.2 ([6dda833](https://github.com/korchasa/flowai/commit/6dda833ef48a66724c91abdd924c10048dcd9421))
* **release:** 0.3.3 ([961e332](https://github.com/korchasa/flowai/commit/961e332c3c27c8ce047cd07ca242461aaff8ebb8))
* **release:** 0.3.4 ([c7e9ec2](https://github.com/korchasa/flowai/commit/c7e9ec2b3b9b2ba2b2f8d0d863340fc62b843254))
* **release:** 0.3.5 ([850f04f](https://github.com/korchasa/flowai/commit/850f04fedeef32f5e1d1b5f43346ef72e24fbe77))
* **release:** 0.3.6 ([d36188f](https://github.com/korchasa/flowai/commit/d36188fc214be24fec1daa9ff45b0729ab37d798))
* **release:** 0.3.7 ([781552b](https://github.com/korchasa/flowai/commit/781552b0708d7ff4a086675c3bd9a5dbc5de7852))
* **release:** 0.3.8 ([0f1e134](https://github.com/korchasa/flowai/commit/0f1e134980341562285594881c93fa286b347ae1))
* **release:** 0.3.9 ([d9f4214](https://github.com/korchasa/flowai/commit/d9f42149d46bf71678ce4031cc6c86b730c20882))
* **release:** 0.4.0 ([5874b03](https://github.com/korchasa/flowai/commit/5874b03c0987ca416caabb61dbba4ff79426e763))
* **release:** 0.4.1 ([109f7b4](https://github.com/korchasa/flowai/commit/109f7b4822f01bcc33145bdc0b7557bda7c3a43e))
* **release:** 0.4.10 ([1c93bd3](https://github.com/korchasa/flowai/commit/1c93bd3222034ef079577c4de972d5c5894293a9))
* **release:** 0.4.11 ([b2ffdfa](https://github.com/korchasa/flowai/commit/b2ffdfa6a27689b9c642faa477f6c6bc1c941421))
* **release:** 0.4.12 ([56181c2](https://github.com/korchasa/flowai/commit/56181c2a1db5863fd6b742db86165f2e2b50bf29))
* **release:** 0.4.13 ([4575b2c](https://github.com/korchasa/flowai/commit/4575b2c933fc66bfdd776d0a99fcd5dd410102b7))
* **release:** 0.4.14 ([15f62ac](https://github.com/korchasa/flowai/commit/15f62ac4b3d675a85b23c00f57cf670f81b7272a))
* **release:** 0.4.15 ([15b26da](https://github.com/korchasa/flowai/commit/15b26da719482ddd482d1652d57dfa1f902a46b2))
* **release:** 0.4.16 ([b483111](https://github.com/korchasa/flowai/commit/b483111c748d54de8bd0dbac5525e601f695df0f))
* **release:** 0.4.17 ([a0b2102](https://github.com/korchasa/flowai/commit/a0b2102d6d6c57d6783ed693ef1d28ef279c01bd))
* **release:** 0.4.18 ([bceaf83](https://github.com/korchasa/flowai/commit/bceaf834783e883786cea92cc4b260715e17dfae))
* **release:** 0.4.19 ([5405447](https://github.com/korchasa/flowai/commit/54054470d22ad46736f80e62b21b5c58e7334534))
* **release:** 0.4.2 ([5481251](https://github.com/korchasa/flowai/commit/548125117ca5e1359559eeaed70da444c8de4e4d))
* **release:** 0.4.20 ([d9aef6b](https://github.com/korchasa/flowai/commit/d9aef6b4f31fc39586592653e87d927d4f94a06d))
* **release:** 0.4.3 ([e1b6b60](https://github.com/korchasa/flowai/commit/e1b6b600323f2f06fdbcabede1c676ad476aaf9e))
* **release:** 0.4.4 ([0037be2](https://github.com/korchasa/flowai/commit/0037be2c5441214b53152ad280e40a60037008c5))
* **release:** 0.4.5 ([bd95cc6](https://github.com/korchasa/flowai/commit/bd95cc62d0c75a4cdcadb892dd5760d2f571770f))
* **release:** 0.4.6 ([fa10fe9](https://github.com/korchasa/flowai/commit/fa10fe9ce2d1c50f5039ea813d769151cde332ad))
* **release:** 0.4.7 ([cadaf24](https://github.com/korchasa/flowai/commit/cadaf249aa1574bd2c45f6054448e10087e6238f))
* **release:** 0.4.8 ([4a05557](https://github.com/korchasa/flowai/commit/4a05557a45666b0aaf4049e420a88ce0dbcf3932))
* **release:** 0.4.9 ([5b8ad48](https://github.com/korchasa/flowai/commit/5b8ad48c054d6de27f6116ecf18d7b3ab858e30e))
* **release:** 0.5.0 ([455aaa6](https://github.com/korchasa/flowai/commit/455aaa6a0e8d05ac99985dcdec1e0f07dd684f9a))
* **release:** 0.6.0 ([e76c18d](https://github.com/korchasa/flowai/commit/e76c18d7c303dfc52ab15f1cd2ffc5721b1357a8))
* **release:** 0.7.0 ([f6c2c03](https://github.com/korchasa/flowai/commit/f6c2c0376df99f2d0a17e7b611e15e0a8fca2007))
* remove .claude/ from tracking and add to .gitignore ([96ec644](https://github.com/korchasa/flowai/commit/96ec644e427cad4e9180d2ea9f53420c65f12443))
* remove .flowai/runs/ from tracking ([02aa0d2](https://github.com/korchasa/flowai/commit/02aa0d261eb9314560ee54dcdd6f235cc4f71f17))
* remove deprecated commands and rules ([d35ff91](https://github.com/korchasa/flowai/commit/d35ff9159dd3ab3a1aad1d920f31f9185330023d))
* remove deprecated settings.json and whiteboard.md files ([099dec0](https://github.com/korchasa/flowai/commit/099dec056c3e366f9a1da06cb335f3fa3b12b7b9))
* remove flowai-example and prevent re-creation ([f65bed4](https://github.com/korchasa/flowai/commit/f65bed4108857fa9fb6524de9e11014ad56b2e58))
* remove obsolete R&D tasks format documentation ([96bb277](https://github.com/korchasa/flowai/commit/96bb27799fc03f5cf2908594fc60acc257235652))
* remove write-skill command ([c099095](https://github.com/korchasa/flowai/commit/c099095c935357ec322262b508143f071f2adc90))
* **repo:** collapse legacy three-file AGENTS.md layout ([b6c75af](https://github.com/korchasa/flowai/commit/b6c75af51760e13d9e132d0466beac35c0d1f78a))
* **scripts:** add IDE environment detection utility script ([c5566c0](https://github.com/korchasa/flowai/commit/c5566c03fc9b63c876057b464dc08708d86aa759))
* sync framework skills/agents via flow-cli ([2a6db9a](https://github.com/korchasa/flowai/commit/2a6db9a070f47c0b15cdfbb7571856a393e56e7b))
* update .gitignore and add .cursorignore ([800f44a](https://github.com/korchasa/flowai/commit/800f44a1c90cba60be40b2eb276b975bc197d8d9))
* update .gitignore and enhance README with new command descriptions ([8ec97a5](https://github.com/korchasa/flowai/commit/8ec97a5e846b701f2281f0b3bf3fd1a0158f7e66))
* update .gitignore to ignore .vscode ([553c382](https://github.com/korchasa/flowai/commit/553c382ca7bccc677a06bb090e1ef063719fbde3))
* update .gitignore to ignore documents directory ([5a4ee0b](https://github.com/korchasa/flowai/commit/5a4ee0b277047079e8adbfd1568aec1a9acf0a16))
* update flow-cli submodule (PATH docs) ([70671e8](https://github.com/korchasa/flowai/commit/70671e8a28ced0714b03de75ec9b1672bb5c9cdd))
* Update project files and add README.md ([1cb69ba](https://github.com/korchasa/flowai/commit/1cb69baace274ed8c00a131309d265363257540b))
* update repo scaffolding and cleanup ([324ce4e](https://github.com/korchasa/flowai/commit/324ce4e59a416475269a60151340184a93f0d25b))
* update repo URL korchasa/flow → korchasa/flowai ([6b348ac](https://github.com/korchasa/flowai/commit/6b348acb1c1ac10603e671a1075e9cb4d5ae7c15))
* **vscode:** remove .vscode/settings.json ([5fedb82](https://github.com/korchasa/flowai/commit/5fedb82e652d8bedebe20b949679520c79d28e48))

## 0.7.0 (2026-04-12)


### ⚠ BREAKING CHANGES

* **framework:** framework/core/assets/ no longer ships
AGENTS.documents.template.md or AGENTS.scripts.template.md.
pack.yaml `assets:` map is now single-entry. Downstream
projects must run `/flowai-update` to collapse their legacy
three-file AGENTS.md layout; `flowai-update` detects the
legacy layout and guides a per-file confirmation merge.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
* All skill names changed from af-* to flow-*.
Commands like /af-commit are now /flow-commit.

Co-authored-by: Cursor <cursoragent@cursor.com>
* **rules:** Rule files moved from .mdc extension to RULE.md in directories.
Cursor IDE will automatically detect and load rules from new structure.

### Features

* add 'fail fast' strategy to AGENTS rules ([8557845](https://github.com/korchasa/flowai/commit/855784514d0a54f89cfa03ee9141a3ec263cedc1))
* add af-skill-generate-code and context-inefficiency benchmark scenario ([bcd1d50](https://github.com/korchasa/flowai/commit/bcd1d5062dc608217a35a8056c906dfb13d2dac6))
* add Cursor desktop and OpenCode guides to skills catalog ([ed5718e](https://github.com/korchasa/flowai/commit/ed5718eff822af1921085dfc0479fcc17571df05))
* add extract-claude-code-prompt skill for prompt reverse-engineering ([1b5f4c2](https://github.com/korchasa/flowai/commit/1b5f4c29c96df898e5c13bd99255004537646a53))
* add flow-skill-playwright-cli and update requirements ([e1321c1](https://github.com/korchasa/flowai/commit/e1321c1a032451e2c11b316686e2d8196494e5d9))
* add how-to guide for writing DEP ([723de86](https://github.com/korchasa/flowai/commit/723de86a6d92ad7a6aeeb705ff7a44b4a9d6e414))
* add new commands and enhance existing development workflows ([0926ab2](https://github.com/korchasa/flowai/commit/0926ab25351fc036d8dee32dcb4fecf8f0d2919c))
* add QA command for task verification and cleanup ([73ce2d0](https://github.com/korchasa/flowai/commit/73ce2d0e30f462f8b5d7d67b3bfa7182bd58a8db))
* add reflect command ([27488f2](https://github.com/korchasa/flowai/commit/27488f2d26e8c576dbf4e6cd8736aafe06f91bf7))
* **af-engineer-skill:** add references and scripts ([576ec4d](https://github.com/korchasa/flowai/commit/576ec4dd92b77567d914af0cfc0d7f7e19d25687))
* **af-engineer-subagent:** add subagent engineering skill ([fad0b60](https://github.com/korchasa/flowai/commit/fad0b6070728ddf89eb75700ee195d2e1907a0ca))
* **af-init:** add component inventory and dev commands configuration ([aa42252](https://github.com/korchasa/flowai/commit/aa422520cee9383c5fd293b6d359b26e4ce93233))
* **af-init:** add standard interface commands to project template ([907de72](https://github.com/korchasa/flowai/commit/907de72a23c2a51e199542d77986b72ee8bba5f2))
* **af-init:** improve brownfield workflow and agent template ([70df9b3](https://github.com/korchasa/flowai/commit/70df9b38999f2a91f4ab26fc5acef3454f0851e5))
* **af-init:** move documentation generation from script to agent ([fa66a4b](https://github.com/korchasa/flowai/commit/fa66a4bae492ed1c047de9c6adf3337f4b21ad68))
* **af-init:** preserve PROJECT_RULES on AGENTS regeneration ([82d5968](https://github.com/korchasa/flowai/commit/82d5968912b58e210d96184646ba5a102fe794ec))
* **af-setup-code-style:** add Deno and strict TS setup skills ([e899178](https://github.com/korchasa/flowai/commit/e899178a2fd2d265c28cd7d639f9340fbf5f3d6e))
* **af-skill-ai-skel-ts:** add AI agent scaffold skill ([bc8ac83](https://github.com/korchasa/flowai/commit/bc8ac83faf5593a5d32c2a2f77d2b0beced4f962))
* **af-skill-configure-deno-commands:** add skill for standardizing deno dev commands ([41962cd](https://github.com/korchasa/flowai/commit/41962cd3c777636a839b4626fbf4497fc5c81d71))
* **af-skill-configure-strict-typescript:** add strict TypeScript configuration skill ([dd0f449](https://github.com/korchasa/flowai/commit/dd0f44910c4e4fb3275b521c9b656822a80f275f))
* **agents:** add flow-console-expert subagent ([36ea657](https://github.com/korchasa/flowai/commit/36ea657e5821c63f0d62f13115f0e29a2361b144))
* **agents:** add general-purpose executor agent ([e79843c](https://github.com/korchasa/flowai/commit/e79843cddc537cae605717ea15ed70e475b19d7f))
* **agents:** specify default models for prompt-engineer and skill-executor ([3a24d18](https://github.com/korchasa/flowai/commit/3a24d18aab7099de6def063f148291e66a4e72cf))
* **automation:** add automation pack with SDLC pipeline, role-specific subagents, and benchmarks ([9ad0482](https://github.com/korchasa/flowai/commit/9ad048212608863b5e3a06d96b9c994c33ba8610))
* **bench:** add pack-level AGENTS.md rules benchmarks and relocate templates ([eeb599d](https://github.com/korchasa/flowai/commit/eeb599d1e550da4dc8112be4dff940573775b9fc))
* **bench:** implement secure dockerized execution for benchmarks ([#4](https://github.com/korchasa/flowai/issues/4)) ([ce1d4c1](https://github.com/korchasa/flowai/commit/ce1d4c15745c4f2ac6ec103724016fe6bef1a35a))
* **benchmarks:** add 25 new benchmark scenarios for framework skills ([8673a36](https://github.com/korchasa/flowai/commit/8673a36cbc79ac080714d5f0bb59b4c498d1e6ee))
* **benchmarks:** add benchmark system for subagents ([8b738c5](https://github.com/korchasa/flowai/commit/8b738c574f72c9292d42605d9546a271f3e6f007))
* **benchmarks:** add multi-IDE support via adapter pattern ([#6](https://github.com/korchasa/flowai/issues/6)) ([97b19b8](https://github.com/korchasa/flowai/commit/97b19b88064f4fb943fa42e07c1fcf19aaa03537))
* **benchmarks:** add pack-scoped sandbox isolation and cross-pack reference validation ([2577303](https://github.com/korchasa/flowai/commit/25773036c196d1db43c8f699a1ba5390579f0cba))
* **benchmarks:** generate AGENTS.md from templates, add CLAUDE.md symlinks ([e86502b](https://github.com/korchasa/flowai/commit/e86502bb93c0b5cca4013c4db1d8a69b4ecc0012))
* **benchmarks:** migrate to stream-json, add NO_COLOR support, skip logic ([24338aa](https://github.com/korchasa/flowai/commit/24338aa1eb98a96aace698aa1a43bf3c7c30597e))
* **benchmarks:** switch judge to Claude CLI, add parallel execution and explicit trace IDs ([f75c2f1](https://github.com/korchasa/flowai/commit/f75c2f187fe4c888c2f513099d4f6999712b1357))
* **catalog:** add flow-commit agent for automated commit workflow ([e597da2](https://github.com/korchasa/flowai/commit/e597da2bf6dca338113394e6950c955edfd70f0b))
* **catalog:** add flow-convert-cursor-to-claude skill ([65bd29a](https://github.com/korchasa/flowai/commit/65bd29a60325e85d501a118e7c040c0ed7050f3f))
* **catalog:** add flow-execute and flow-plan agents ([24ad2ba](https://github.com/korchasa/flowai/commit/24ad2ba5e3bfdc95476095b553051b9a08af21cc))
* **catalog:** add flow-skill-deep-research skill and deep-research-worker agent ([43624a6](https://github.com/korchasa/flowai/commit/43624a61dddd0030760b91c2d6c780579a6e4387))
* **catalog:** disable model invocation for engineer and setup skills ([b4670b2](https://github.com/korchasa/flowai/commit/b4670b207af6ff6723dd888096669208c8bfdd08))
* **checks:** add naming prefix validator (NP-1: all primitives must use flowai- prefix) ([d326727](https://github.com/korchasa/flowai/commit/d326727e3aff2beddb7f6d21e546b7b10e136b06))
* **cli:** --version checks for updates and shows update command ([dc0db22](https://github.com/korchasa/flowai/commit/dc0db22023ae52c56cf0fa1d3fde5e1e256bedaa))
* **cli,framework:** add CLI update step to flow-update skill and version hint in IDE guard ([3529b98](https://github.com/korchasa/flowai/commit/3529b98f978c0e2c3a0f1f3c47a5ff38da81d850))
* **cli,update:** complete sync output for all primitive actions + frontmatter validation ([7dbcb5b](https://github.com/korchasa/flowai/commit/7dbcb5be1b5169da50e7e17be93f2a42aa1ca97d))
* **cli:** add --local sync mode; stop tracking .claude/ in git ([705c0d0](https://github.com/korchasa/flowai/commit/705c0d022b94aef2a1389ac9b7b7b29a1e089b77))
* **cli:** add `flowai loop` command for non-interactive Claude Code execution ([913a731](https://github.com/korchasa/flowai/commit/913a7317fb07d04fccbfa3bebb9b5230773e564e))
* **cli:** add `flowai update` self-update subcommand ([0e53a89](https://github.com/korchasa/flowai/commit/0e53a89ad149476f74c0a1c9cb4c42b5de6c48f7))
* **cli:** add migrate subcommand for one-way IDE primitives migration ([219b24a](https://github.com/korchasa/flowai/commit/219b24ad3843dbd016046474b44bb9c50cccdd94))
* **cli:** add non-interactive config generation for -y flag ([d8bffa7](https://github.com/korchasa/flowai/commit/d8bffa73ac469110723dd7ae81bbc4b8630e27ba))
* **cli:** add OpenAI Codex IDE as a first-class target ([6df3b8d](https://github.com/korchasa/flowai/commit/6df3b8d50c248d394fd75836ae5d60e02424a0b0))
* **cli:** add source override for installing from git branch or local path ([ad80930](https://github.com/korchasa/flowai/commit/ad80930ca92218b7d970cae2b7d5a82e8e632564))
* **cli:** decouple AGENTS.md templates from flowai-init scaffolds ([905ca97](https://github.com/korchasa/flowai/commit/905ca97508cea7e93de5cf748fe32e318e5eb297))
* **cli:** delete excluded framework resources during sync ([72ba321](https://github.com/korchasa/flowai/commit/72ba321260c50d14ff17de13437765704a63514e))
* **cli:** implement cross-IDE user resource sync (FR-10.8, FR-10.9) ([a34059f](https://github.com/korchasa/flowai/commit/a34059f2475d2c1e92f461cbafcd0311a1ead0f6))
* **cli:** interactive update prompt with deno.lock pinning fix ([1040dea](https://github.com/korchasa/flowai/commit/1040deaac22bea796a30297902c6bc0372e75c62))
* **cli:** sync core assets to IDE config dirs ([06a8aba](https://github.com/korchasa/flowai/commit/06a8abac0b2b748ae3018c6f0d45552a7bc9d944))
* command to build CLAUDE.md file using .cursor/rules ([8a82ab1](https://github.com/korchasa/flowai/commit/8a82ab16ce2e3e02d51f618c2d78c851a9823c56))
* **commands:** add analysis and gap filling step to execution workflow ([887b344](https://github.com/korchasa/flowai/commit/887b34445bf03c6e02df566b97769d41ee681eba))
* **commands:** add docs-check command ([79ab673](https://github.com/korchasa/flowai/commit/79ab673123661979e6f9ac1dd23d133668c8f861))
* **commands:** add error analysis workflow ([3367e92](https://github.com/korchasa/flowai/commit/3367e9230dcef65473c32aa3d912db327d6d5407))
* **commands:** add maintenance command ([f24db45](https://github.com/korchasa/flowai/commit/f24db456efe3d8e291ca64b1548514bb97efbca4))
* **commands:** add task-build-claude-md command with implementation script ([4a48cfd](https://github.com/korchasa/flowai/commit/4a48cfd05d4c9e33bbc495e8de62fe9dd9a6a4b1))
* **commands:** automate commit workflow with atomic grouping ([1033c25](https://github.com/korchasa/flowai/commit/1033c25576efc4894942dab6a0b4823cecc04b8a))
* **commands:** enhance init command workflow ([6a4f8c7](https://github.com/korchasa/flowai/commit/6a4f8c7bb66fd199d4bf1e37ace56796bbc0611e))
* **commands:** implement GODS framework and chat-first reasoning in planning ([90aeb21](https://github.com/korchasa/flowai/commit/90aeb213364c631c0b5f2672496997de37e39e92))
* **commands:** reorganize tasks and add agent rules ([88faf75](https://github.com/korchasa/flowai/commit/88faf75ef04fbc271e5c179e204375fb61952417))
* **configure-deno-commands:** require parallel buffered check execution ([5ab5860](https://github.com/korchasa/flowai/commit/5ab5860d8882abf3a14316ee70efee1350a6aaad))
* **core:** add flowai-reflect-by-history skill ([93d649a](https://github.com/korchasa/flowai/commit/93d649a266fa1cafc616102ad8ea455316c915c0))
* **core:** add parallel execution to deno task check and review/commit skills ([e715832](https://github.com/korchasa/flowai/commit/e715832d15bae08df09db261deef34a72d0e9b4a))
* **core:** integrate AskQuestion and SwitchMode tools for interactive clarification ([babd1fe](https://github.com/korchasa/flowai/commit/babd1feab62a47e706a073d6a34ef5e41372ae7e))
* **cursor:** add initial task docs, rule guidelines, and design docs; update README and .gitignore ([03857ee](https://github.com/korchasa/flowai/commit/03857ee3ee04cf567a9c8f62a15ae35d7e51eac9))
* **deno-cli:** add skill for managing Deno capabilities via CLI ([d3b627f](https://github.com/korchasa/flowai/commit/d3b627f496292ea8977b5f2d3298415c7d5b2c59))
* **deno-deploy:** add local debugging protocol and unstable APIs guide ([2e6cee9](https://github.com/korchasa/flowai/commit/2e6cee9be7c851b0f1131b2da3072e4a34c61e5e))
* **deno-deploy:** add skill for managing Deno Deploy cloud services ([e5d4b10](https://github.com/korchasa/flowai/commit/e5d4b1097ed25e2fbdaed8513dbc30758a074fac))
* **devcontainer:** add Claude Code auth forwarding from macOS Keychain ([99d3fa7](https://github.com/korchasa/flowai/commit/99d3fa771b609fe624ff54c89a8f66b3ee0236e4))
* **devcontainer:** add gh CLI auth and git credential helper to setup-container.sh ([3bd9387](https://github.com/korchasa/flowai/commit/3bd93879597115155278473158b555388ecf9378))
* enforce IDE-agnostic language and update skills ([90fb207](https://github.com/korchasa/flowai/commit/90fb207000082335d74d9e837cdf85d3d96defc7))
* **engineer-rule:** update Claude Code rule semantics based on experimental verification ([44986cf](https://github.com/korchasa/flowai/commit/44986cf377f7f86dee11959391c01c2327a2d0ea))
* **engineer:** add OpenCode IDE support to all engineer skills and docs ([1e50994](https://github.com/korchasa/flowai/commit/1e50994637e4c8beb7f37e20bda38798390e0ba1))
* **experiments:** add sweep subsystem and claude-md-length study ([d4a4a23](https://github.com/korchasa/flowai/commit/d4a4a238f4e663d0eced725cdac081068eeea1af))
* extend frontmatter for skills and agents with model tiers ([c06eea6](https://github.com/korchasa/flowai/commit/c06eea6f6e1d83bb6bdb7a2acfe8adac5356befa))
* **flow-cli:** add self-update check against JSR registry ([8c63c5e](https://github.com/korchasa/flowai/commit/8c63c5e6bb1b10aa2a65db5e9a4f9fcd82cb202e))
* **flow-commit:** enforce consolidation-first commit grouping ([78acd15](https://github.com/korchasa/flowai/commit/78acd158961d70562c0b03fdf02145c3c6ddc022))
* **flow-init:** add 'no tables in chat' rule to AGENTS template ([e8a2d65](https://github.com/korchasa/flowai/commit/e8a2d65eaead9895502654c3cb0f492509f085f3))
* **flow-init:** add CLAUDE.md symlink step and fix evidence references (FR-19) ([cbde0d4](https://github.com/korchasa/flowai/commit/cbde0d43bedbed15abdbae22ba9e112c110dcf27))
* **flow-init:** add Deno tooling option to interview ([fbf5151](https://github.com/korchasa/flowai/commit/fbf515151e81b7d9b6d9ddd092f3b404c3d1892a))
* **flow-init:** split AGENTS.md into domain-scoped files with manifest-driven generation (FR-12) ([1a08122](https://github.com/korchasa/flowai/commit/1a0812217d6cef9722c453cbce4dc628f226c0d6))
* **flow-reflect:** add undocumented discoveries and automation opportunity analysis ([7071875](https://github.com/korchasa/flowai/commit/7071875ab0379cc917fd64cc2b9b26c631b6ba2c))
* **flow-skill-executor:** add introduce-yourself step to workflow ([3ad6d54](https://github.com/korchasa/flowai/commit/3ad6d5421294d0fb04875e1cd3b57475d89f0216))
* **flow-skill-setup-ai-ide-devcontainer:** add feature discovery step and catalog (FR-20.11) ([29fef36](https://github.com/korchasa/flowai/commit/29fef36147e8006087e72ca4a8ef8dd8f168f6e9))
* **flow-skill-setup-ai-ide-devcontainer:** complete FR-20 coverage gaps (SDS, benchmarks, multi-CLI) ([7d6e54d](https://github.com/korchasa/flowai/commit/7d6e54d4a329764fa241c6a2265b377079b1a44a))
* **flowai-plan:** improve variant selection flow and fix interactive benchmark infrastructure ([1b47450](https://github.com/korchasa/flowai/commit/1b474503a61d12d60b03baa1edefb04225056d98))
* **framework,cli:** implement pack system — flowai-* renaming, hooks/scripts, rich sync output ([5662396](https://github.com/korchasa/flowai/commit/56623963e4c7bb3c914770dadce43ba4c20383e2))
* **framework:** add clarity review criterion and TS no-nested-ternary rule ([67c78a8](https://github.com/korchasa/flowai/commit/67c78a81528df332e3ad486f4b421b80b22ce42f))
* **framework:** add explicit git diff commands to flow-update skill ([3dab615](https://github.com/korchasa/flowai/commit/3dab6157ac6f0f159c55301642fcb8964a282508))
* **framework:** add flow-update skill and CLI IDE context guard ([e4c072f](https://github.com/korchasa/flowai/commit/e4c072fd386c85bf2d3975fe0c90c19e8352cf15))
* **framework:** add interactive-teaching-materials skill ([bbbda6e](https://github.com/korchasa/flowai/commit/bbbda6e1f19a1c0e07b9310d8fe642a9da433b82))
* **framework:** add skill adaptation to flowai-update ([47fdfc6](https://github.com/korchasa/flowai/commit/47fdfc6d13ef7adfb7ee027be7aa3277ecc5f056))
* **framework:** enrich variant analysis with Risks and Trade-offs ([15fe5cd](https://github.com/korchasa/flowai/commit/15fe5cdcfb668f323044f6b52ff61a69ce4cf67a))
* **framework:** mandatory Documentation Audit with gate and report template ([7e90ff5](https://github.com/korchasa/flowai/commit/7e90ff5be963fbf9c6e80abac3295e9f64ad89e2))
* **framework:** migrate benchmarks and runner to pack structure ([4b8161b](https://github.com/korchasa/flowai/commit/4b8161bab811afb3d9105fa9738e55c978a9bc1a))
* **framework:** migrate whiteboard from single file to per-session directory ([97419e3](https://github.com/korchasa/flowai/commit/97419e3a71077db1852478a9102489ba8a8e7b2e))
* **framework:** propagate FR-<ID> traceability rule to AGENTS template ([6f44e67](https://github.com/korchasa/flowai/commit/6f44e67ec90897458bbf76bfeb8605a5e6c6e710))
* **hooks:** add flowai-session-init-docs SessionStart hook ([bb89fdd](https://github.com/korchasa/flowai/commit/bb89fdd3677472114563e149849df684a6ad443a))
* **hooks:** add framework hooks with IDE-specific config generation ([729fa34](https://github.com/korchasa/flowai/commit/729fa34ac3352ccc9054ee57a1af149cc9033f62))
* implement unified benchmark trace with dashboard and skill grouping ([5474dfb](https://github.com/korchasa/flowai/commit/5474dfbe9c23487c0dd47e48248e1b60f3e8c0b7))
* **install:** add --yes/-y flag for non-interactive execution ([af87bc2](https://github.com/korchasa/flowai/commit/af87bc2a72791b84ee2dc894773e9329beb11188))
* **install:** add global installer for per-IDE agent/skill symlinks (FR-10) ([94817b5](https://github.com/korchasa/flowai/commit/94817b5a2118a8b1eae9c2d88b2de6cef6c70ce2))
* **install:** add remote execution and shell bootstrap (FR-10.6) ([b6de621](https://github.com/korchasa/flowai/commit/b6de621cd0b5cd1cb7ffd77348b2655fc15963ee))
* integrate product vision into AGENTS.md and af-init ([#5](https://github.com/korchasa/flowai/issues/5)) ([2d786db](https://github.com/korchasa/flowai/commit/2d786db3aed034fe92afe8bcf852516f883b284a))
* introduce .dev/ SPOT directory with symlink-based multi-IDE support ([9ac2a13](https://github.com/korchasa/flowai/commit/9ac2a1318ddde135193dac725088cfab790cc880))
* **maintenance:** add deno task scripts and config ([1a14040](https://github.com/korchasa/flowai/commit/1a140403747efab3a485954007f71444b61caf82))
* **maintenance:** make flowai-maintenance interactive with two-phase flow ([b1f01e3](https://github.com/korchasa/flowai/commit/b1f01e38fcbb6d421b537dc023422e7f873c0004))
* **mcp:** add configuration for Cloudflare browser rendering server ([d7e202f](https://github.com/korchasa/flowai/commit/d7e202fbfc3a59eb6300790fdbc847dae06ffe3f))
* migrate framework Python scripts to Deno/TypeScript (FR-13) ([0a778c1](https://github.com/korchasa/flowai/commit/0a778c1fc7e37ce41135b52f91c9f25efbb1955e))
* **pipeline:** add compact SDLC pipeline with Design and Review agents ([f2eb799](https://github.com/korchasa/flowai/commit/f2eb799f998f82dbd7e36a6a405095b272244629))
* **pipeline:** add flowai-pipeline-sdlc — local SDLC pipeline without GitHub ([cd20ac2](https://github.com/korchasa/flowai/commit/cd20ac23242922f741994388d277d251b0d99aba))
* **planning:** add Plan Persistence rule to save plans to whiteboard.md ([e00c89f](https://github.com/korchasa/flowai/commit/e00c89fd8100c870a6ca6c4b91569b72cdedbfed))
* **reflect:** add self-criticism step to reflection skills ([c172951](https://github.com/korchasa/flowai/commit/c172951cbc1c6248b962aa146c2d60947ab89a3b))
* replace /check with iterative /check-and-fix command ([94f7627](https://github.com/korchasa/flowai/commit/94f762709f2a34571833eb455163aada3d825e5c))
* **rules:** add skill-creator guide and scripts ([f5961dc](https://github.com/korchasa/flowai/commit/f5961dcbb393643b00df2401d790eda051ced94f))
* **scripts:** auto-disable ANSI colors when running under Claude Code ([7550a00](https://github.com/korchasa/flowai/commit/7550a00d0f53b77c933c657402def55916357cd8))
* **settings:** update permissions and add additional directories for flow-review-and-commit ([5e81f60](https://github.com/korchasa/flowai/commit/5e81f60d8524b75c7cf0e5a60dbd0480c020cda5))
* **skills:** add flow-spec skill for phased feature specifications ([294a12c](https://github.com/korchasa/flowai/commit/294a12cc54e433909f773500344791e5cdabbbb9))
* **skills:** add flowai-adapt command for standalone primitive adaptation ([fc206e8](https://github.com/korchasa/flowai/commit/fc206e834aff58a066c62b455df40a89eb77b29d))
* **skills:** add instruction coherence and tooling relevance checks to flowai-maintenance ([5d66f8a](https://github.com/korchasa/flowai/commit/5d66f8ac3d0c6542de8aad66a9976546c4763c0b))
* **skills:** add pre-flight project check to flowai-review ([9820c3c](https://github.com/korchasa/flowai/commit/9820c3c29b755d16f578d0be960277ab92df2a52))
* **skills:** close FR-21.3–21.6 universal skill & script requirements ([fe11fad](https://github.com/korchasa/flowai/commit/fe11fad59d704d6b17630f6a0e8bf9646cf54426))
* **skills:** enforce FR-21.1 agentskills.io compliance with validation and fixes ([c7d1b36](https://github.com/korchasa/flowai/commit/c7d1b362aa22bc82abc4377c2afe7cb706f7c0cb))
* **skills:** enforce FR-21.2 cross-IDE script path resolution ([971f660](https://github.com/korchasa/flowai/commit/971f660d05c4b5bbebdc7c5c3dd126a55ac3d2c5))
* **skill:** update flow-skill-analyze-context to focus on total cost estimation ([fed8ba2](https://github.com/korchasa/flowai/commit/fed8ba2e59a7ca26659c6763ca8af704adc97d8b))
* **sync:** implement user commands synchronization across IDEs ([f5471a7](https://github.com/korchasa/flowai/commit/f5471a75c9192b1b1fa36838bad02e280c96d0ac))
* **traceability:** add FR-* code-to-SRS traceability with verification script ([9a45172](https://github.com/korchasa/flowai/commit/9a45172e11c132fa4a7601b27c21e6697c860176))
* **traceability:** add FR-* code-to-SRS traceability with verification script ([5a6466e](https://github.com/korchasa/flowai/commit/5a6466e2342cb9af0242a9c1a28070bc2db88cfa))
* universal agent format + flow-cli distribution ([#7](https://github.com/korchasa/flowai/issues/7)) ([45ad03e](https://github.com/korchasa/flowai/commit/45ad03e200589c2a87644ef116ff35c4482ff41f))
* update /investigate command with iterative workflow ([99ee7f0](https://github.com/korchasa/flowai/commit/99ee7f01cbf1d103c41673fa73575e92a3d70abb))
* update commands ([a629309](https://github.com/korchasa/flowai/commit/a629309ce4d7f7bdd7c4f14b1217d26dbe240456))


### Bug Fixes

* **af-init:** align documentation generation with standard schema ([513960a](https://github.com/korchasa/flowai/commit/513960a3b8a392babcdd23b171f9ec3236cca1b3))
* **bench:** add pre-spawn skill mount check and short-output warning ([f1db2c9](https://github.com/korchasa/flowai/commit/f1db2c928651c69e4f83345eb61f908c1486bebf))
* **bench:** copy framework commands/ into sandbox .{ide}/skills/ ([23e8fe3](https://github.com/korchasa/flowai/commit/23e8fe3d3ec37d7ce103f98e75e9ea5bfae807ff))
* **bench:** correct checklist items in flowai-update benchmarks ([c33f73a](https://github.com/korchasa/flowai/commit/c33f73ab400d8f3a4229b0f3aaec9aa47ec2563d))
* **benchmarks:** add interactive mode to review scenarios (P3) ([c7f96d8](https://github.com/korchasa/flowai/commit/c7f96d88621d4ab4b74eca5b95f7703abecbe151))
* **benchmarks:** fix P5 strict checklists — skill fixes and interactive mode ([021a1f4](https://github.com/korchasa/flowai/commit/021a1f49c4ddca8fbdb0df3c6e796d5f34b655ef))
* **benchmarks:** fix P6 deterministic failures in flow-commit scenarios ([5767164](https://github.com/korchasa/flowai/commit/576716442a4feb1781db1237d54c314a36bc09a9))
* **benchmarks:** handle dynamic exit_code_zero in score test ([d85da90](https://github.com/korchasa/flowai/commit/d85da90d3b165645e313db589d457015146bb5d3))
* **benchmarks:** isolate sandbox with git init to prevent agent escaping to parent repo ([27d5386](https://github.com/korchasa/flowai/commit/27d5386ca57b23fffb977e536058d69fd9165209))
* **benchmarks:** overhaul benchmark infrastructure for reliability ([057e140](https://github.com/korchasa/flowai/commit/057e1406e0b6594a3fb7fb98f2f5d78236929d15))
* **benchmarks:** pass judge evidence via file to avoid E2BIG crashes ([c495e47](https://github.com/korchasa/flowai/commit/c495e471ac20c9877cfedb83f2c716e7d31463c9))
* **benchmarks:** switch engineer-skill/subagent scenarios to .cursor/ to avoid CLI write block ([3558527](https://github.com/korchasa/flowai/commit/355852710ea2d6428aa58d7f9a80dbfaa80d6b2b))
* **benchmarks:** update paths after pack migration, remove stale fixturePath overrides ([94fcc98](https://github.com/korchasa/flowai/commit/94fcc98348b1f61b6a6bf5f54f2e330095d8114c))
* **build:** add agent benchmarks to lint/test excludes, remove orphaned fixture ([3b3b528](https://github.com/korchasa/flowai/commit/3b3b5280bbe71684a360f3babe44cc7e6d87755e))
* **ci:** exclude integration tests from check (API/env dependent) ([145a126](https://github.com/korchasa/flowai/commit/145a12672bbd3145b51c87308a4a832add522cf5))
* **ci:** pass --config to deno install --global in verify-install job ([0a5a6b4](https://github.com/korchasa/flowai/commit/0a5a6b41c33668c161fde8da23b712cc494ae7ab))
* **ci:** resolve non-existent tag in release notes generation ([2536259](https://github.com/korchasa/flowai/commit/2536259d8112defb6a2082ee66c318e4cdb4991a))
* **ci:** stop tracking generated flowai-hooks.json ([b069ed2](https://github.com/korchasa/flowai/commit/b069ed25bdc757fbee01be480bafa840f2c32816))
* cleanup ([7187ed0](https://github.com/korchasa/flowai/commit/7187ed045751616d317ca9d64c9b41d82ac4629a))
* **cli,framework:** clarify flowai sync subcommand in IDE context ([dd00d61](https://github.com/korchasa/flowai/commit/dd00d61f58f4b12dc0db239356d659674c92269e))
* **cli:** add explicit type annotation to cliffy action callbacks ([53c8674](https://github.com/korchasa/flowai/commit/53c86749b98ba7ca6f38f611b6abb5fd2de46db5))
* **cli:** exclude benchmarks and test files from skill distribution ([e98290d](https://github.com/korchasa/flowai/commit/e98290d779b09ce374ac966279a0fb74bfa81f55))
* **cli:** resolve TS2345 in cliffy action callbacks, add deno check to task-check ([4e98269](https://github.com/korchasa/flowai/commit/4e98269fd5b523813cee64df0af43fbe66a53701))
* **cli:** run sync integration test in temp dir to avoid side effects ([33da8f6](https://github.com/korchasa/flowai/commit/33da8f65ec0489418c8d8ef721eb0822e9a84cc7))
* **config:** remove source reference from .flowai.yaml ([c74dd95](https://github.com/korchasa/flowai/commit/c74dd9534270515cdc5054b28841f53e277ec844))
* correct deno fmt exclude config and sync flow-review whiteboard path ([3f61915](https://github.com/korchasa/flowai/commit/3f619156b6cc30288626bd1bcc8434059467e86a))
* **devcontainer:** fix OAuth auth, volume ownership, and error masking in templates ([941000a](https://github.com/korchasa/flowai/commit/941000ac960f7707777ab35313fcabe4b2b55fa0))
* **devcontainer:** switch Claude Code install to official script, expand features catalog ([4954d73](https://github.com/korchasa/flowai/commit/4954d738dbe01c0aa70e2d1ea6d14a28c002371e))
* **devtools:** correct Claude Code rule format in engineer-rule skill ([f8477bb](https://github.com/korchasa/flowai/commit/f8477bb76fa0e6fa88400c22fe086a3dc0a9f595))
* **docs:** correct spelling in plan.md instructions ([c83d897](https://github.com/korchasa/flowai/commit/c83d89718c7cf819634d0373afa5aea0b4263f45))
* **docs:** remove extraneous command from installation instructions in README ([4ab2137](https://github.com/korchasa/flowai/commit/4ab21379c4bee9fd01c629f9040faa94e33498de))
* **docs:** update AGENT.md references to AGENTS.md ([988d72e](https://github.com/korchasa/flowai/commit/988d72e5abd36a35878c7d213af3c2cf49074a0e))
* **docs:** update migration instructions in migrate-run-ts.md ([3f8c58a](https://github.com/korchasa/flowai/commit/3f8c58a58cbb2322c4831f32572a4c525b8b6752))
* **flowai-plan:** enable interactive mode in basic benchmark ([7e1357e](https://github.com/korchasa/flowai/commit/7e1357e0d498d1fab7dc354f78f0465439222f44))
* **flowai-review:** add deletion guard for entire directories ([f7bf231](https://github.com/korchasa/flowai/commit/f7bf2311595d8ae987ae0ea632386400465e6b63))
* **flowai-review:** gate stack-specific checks on manifest detection ([0605c8e](https://github.com/korchasa/flowai/commit/0605c8eaad2c14d07cbbeb471a7bf6912c648014))
* **fmt:** format benchmark file that broke CI ([224a4a7](https://github.com/korchasa/flowai/commit/224a4a71c4cc13779177d4a19c0b000cb0f676bb))
* **framework:** use system temp dir instead of _research_tmp in deep-research skill ([bb37250](https://github.com/korchasa/flowai/commit/bb372500b31dfa3b5dc1746df960285c2a0e73b8))
* **hook:** isGitCommit handles quoted strings, -c flags, and subshells ([7b5e194](https://github.com/korchasa/flowai/commit/7b5e1943c5731cecf570775e60bb83f4d8b61ad0))
* **install:** use full jsr: specifier for remote execution compatibility ([0da4a94](https://github.com/korchasa/flowai/commit/0da4a94955c6716b80b2667d7fab040df97a4838))
* **plan:** make critique step automatic instead of asking permission ([65e801b](https://github.com/korchasa/flowai/commit/65e801bd8e6543c2b6f07dc0ff8586e609557615))
* **publish:** un-exclude generated artifacts from JSR publish ([0bb79f3](https://github.com/korchasa/flowai/commit/0bb79f38d88db640d4643f596ac2ab241adf7021))
* **scripts:** use jsr: specifier in generate_agents.ts; close 10 FR-21 criteria ([7d14e0a](https://github.com/korchasa/flowai/commit/7d14e0aaf29fd4b26b7d34ab9e9ef07df9d43168))
* **security:** bump next from ^14.0.0 to ^15.5.10 in benchmark fixture ([ba4e081](https://github.com/korchasa/flowai/commit/ba4e0813868644f278182b909d4e308cb6365498))
* **skill:** make asset artifact verification unconditional in flowai-update ([b1b6817](https://github.com/korchasa/flowai/commit/b1b68177a389f223f11e5cf7c91671d65d0c0a18))
* **skills:** correct script path in analyze-context and remove --headed flag from playwright-cli ([e6a4a5c](https://github.com/korchasa/flowai/commit/e6a4a5ca95affafd344b5042904a9726108ffeb1))
* **update:** handle invalid YAML in parseFrontmatter gracefully ([e66c605](https://github.com/korchasa/flowai/commit/e66c605d111ff3131120644243d89bc266280f49))


### Continuous Integration

* **release:** merge CI jobs into single pipeline with standard-version automation ([acbfc03](https://github.com/korchasa/flowai/commit/acbfc03c4a94402b3244a66b25386884ecab6aaf))


### Build System

* add CI integrity checks and update judge model ([cf9552e](https://github.com/korchasa/flowai/commit/cf9552e454a160c5cf434eaf2bc8f549f48bd3af))
* **ci:** add custom release notes generation from conventional commits ([fac8e38](https://github.com/korchasa/flowai/commit/fac8e38ff9ea519160621ce0f0db2f0afe96afe5))
* **ci:** pin Deno to 2.7.11 to fix fmt mismatch ([0eca993](https://github.com/korchasa/flowai/commit/0eca993a707172175266d8be8a4cfbe93380145b))
* **ci:** pin Deno to 2.7.4 and revert HTML formatting ([1295040](https://github.com/korchasa/flowai/commit/1295040d67a543d8bafc0cdce43a5fdd69edd750))
* **ci:** pin Deno version to 2.7.11 ([1cee3d3](https://github.com/korchasa/flowai/commit/1cee3d3de6b7a5615b8710d04dfe43a196520b0c))
* exclude markdown files from formatting, cleanup worktrees.json ([2c2a2fe](https://github.com/korchasa/flowai/commit/2c2a2fea6466d91d720c6c4db5a4b9aa92e64918))
* pin GitHub Actions to SHA checksums ([9b06f47](https://github.com/korchasa/flowai/commit/9b06f47d34f859789d0ed5a28261cd4bc534c1a0))
* update deno.lock ([ef9543f](https://github.com/korchasa/flowai/commit/ef9543f0193e226ce62bd719764b17a716fdd605))


### Agent Changes

* add Benchmark TDD flow to project instructions ([ae12daa](https://github.com/korchasa/flowai/commit/ae12daa5de8c4d5e4a26b125fbe8a6f55841cfdb))
* add evidence links to all acceptance criteria in SRS ([d819ee4](https://github.com/korchasa/flowai/commit/d819ee4bb77ee8d1349fbb9c2427a7f9cebd107c))
* add relative paths rule to AGENTS.md and template ([605e556](https://github.com/korchasa/flowai/commit/605e556454eb40bc1073dfc23f3e724d9bd6c86e))
* **AGENTS:** update guidelines to include post-session review and evidence provision ([f3927e3](https://github.com/korchasa/flowai/commit/f3927e3ede008971910de28047e84ed65c8dd157))
* **commit-review:** separate responsibilities between review and commit, add whiteboard cleanup ([c79d0bc](https://github.com/korchasa/flowai/commit/c79d0bc2ed018ff033705b31afdca9894e2f0089))
* **core:** add dynamic doc discovery, whiteboard context, and parallel delegation benchmarks ([54656b6](https://github.com/korchasa/flowai/commit/54656b6b0042171ef90efcb764af5b778468fed6))
* fix inconsistent punctuation in project rules ([9138896](https://github.com/korchasa/flowai/commit/91388969495ec3e4531fdf6fbc28709115399050))
* **flow-commit:** add agent: commit type for AI config changes (FR-11) ([f11dcbc](https://github.com/korchasa/flowai/commit/f11dcbce601d651801ef09b6e5c231cc9b2fb5d5))
* **flow-commit:** add suggest-reflect step after commit ([00a6910](https://github.com/korchasa/flowai/commit/00a69102ef599110f29161c32ac4506c79f7ca66))
* **flow-engineer-hook:** add cross-IDE hook docs and benchmarks (FR-14, FR-15, FR-16) ([202657e](https://github.com/korchasa/flowai/commit/202657e1dbbf5e1b479d2c0eb9e643605aa08f44))
* **flow-review-and-commit:** implement composite review+commit command (FR-18) ([5e512cf](https://github.com/korchasa/flowai/commit/5e512cf23b9ed58112c68b3321692ecb3933e545))
* **flow-review:** inline workflows in composite skill, add sync check and benchmarks ([f804d83](https://github.com/korchasa/flowai/commit/f804d8304d93fd72eb0eb678eb7774ac90884fa2))
* **flow-skill-setup-ai-ide-devcontainer:** add devcontainer skill, update FR-10/FR-20 requirements ([0408c38](https://github.com/korchasa/flowai/commit/0408c38dd0e8ba2395d8cd2cd9da00c16b472c43))
* **flowai-commit:** add missing CLAUDE.md symlink in dynamic-doc-list fixture ([6271040](https://github.com/korchasa/flowai/commit/6271040a6de00d49a00d55ce9ee448dce0d8f04c))
* **flowai-reflect:** add cross-session pattern analysis ([d49b1a4](https://github.com/korchasa/flowai/commit/d49b1a40744d92f87ee5015e6117c1a5d74fdea3))
* maintenance — fix flow-* naming, improve skill instructions, add JSDoc ([c247581](https://github.com/korchasa/flowai/commit/c247581f535255858c9f096487e7d9f2f74dea60))
* replace bare @std/ specifiers with jsr: for standalone script independence ([be2839f](https://github.com/korchasa/flowai/commit/be2839f91cad7d3885a1a225e30d5ced36f09c98))
* replace flow-qa with flow-review combining QA and code review roles ([4149a7b](https://github.com/korchasa/flowai/commit/4149a7b8a2240362c1205e86cd16fc10c3e148b5))
* resolve IDE support scope to 3 IDEs (FR-17) ([5355740](https://github.com/korchasa/flowai/commit/5355740b4615d0e8da9ccaa13a6d6212a962ce7e))
* use portable <this-skill-dir> placeholder for bundled script paths ([07b005d](https://github.com/korchasa/flowai/commit/07b005d203a9764101131d41e99d502eb0bd0f67))


### Documentation

* add benchmark test-fitting and static mocks rules, clarify cross-pack ref checker ([cb965fa](https://github.com/korchasa/flowai/commit/cb965fa2333152d6df1f28dc293678d28b7bf83e))
* add CODE STYLE RULES for Go (Golang) ([e2f806d](https://github.com/korchasa/flowai/commit/e2f806df97fa9aa3c2992deec578b68d4cae44db))
* add code-style-typescript-deno.mdc with TS strict rules and Deno import guidance ([950352c](https://github.com/korchasa/flowai/commit/950352cdb1bf8b5c19a97f2177d1c56983695047))
* add deno-cli and deno-deploy to skill coverage matrix ([acd09fb](https://github.com/korchasa/flowai/commit/acd09fb1badc6734e412a7f56b7f45ecd1b5919b))
* add descriptions to command files for clarity and guidance ([89beca2](https://github.com/korchasa/flowai/commit/89beca27671472bfdbc3fe5a05e50cb22e89eec6))
* add flow-review-and-commit command and FR-18/FR-19 requirements ([60fb47b](https://github.com/korchasa/flowai/commit/60fb47bbf0531af7810516ad1c982f438abd340e))
* add guidelines for writing Product Requirements Documents (PRD) ([3548cf0](https://github.com/korchasa/flowai/commit/3548cf0858d667c6e07bf95c70ec5e3e7750c4d4))
* add IDE comparison and research documents ([dfa1821](https://github.com/korchasa/flowai/commit/dfa18214d9f8843e3e09f5141928d50e09445da8))
* add JSDoc to benchmark lib, rewrite scripts/AGENTS.md, clean up duplicates ([baf950e](https://github.com/korchasa/flowai/commit/baf950ee9546d07e45c4238146fa1cdb2d3c7411))
* add local check requirement for CI/CD edits ([49e3aa2](https://github.com/korchasa/flowai/commit/49e3aa27a7050876fba20efb512b99b976b59452))
* add logic-focused testing rule to AGENTS.md and template ([a7c8c16](https://github.com/korchasa/flowai/commit/a7c8c1657bedc7445a2ba1a150d736a60bb05902))
* add maintenance report to whiteboard ([7b0473d](https://github.com/korchasa/flowai/commit/7b0473dde820fb3f55982ead3f000d86ab185b35))
* add PoC rules and update task-answer command ([66faf13](https://github.com/korchasa/flowai/commit/66faf13e683d99fe9c17352076f7961285957162))
* add Product Vision Document creation command and guidelines ([3bb9386](https://github.com/korchasa/flowai/commit/3bb93865188bc512be250b00f3d11d810486ff3c))
* add Reference-First planning rule to AGENTS.md ([4172a53](https://github.com/korchasa/flowai/commit/4172a5392b97b29836e93890ea2a38c1d91671e8))
* add task planning and Q&A session guidelines ([e8f8c61](https://github.com/korchasa/flowai/commit/e8f8c612b1a96a8f1db88616fac2777696965807))
* add task-create-rule.md for Cursor IDE rule development ([3d02338](https://github.com/korchasa/flowai/commit/3d02338019a8f580f03b120b5796647c913d8a35))
* add task-write-skill.md for IDE Skill file creation ([8c7229a](https://github.com/korchasa/flowai/commit/8c7229a4a84c7a7a78fac7b0a72d4204205b48cb))
* **af-do:** clarify skill overview description ([4ec5488](https://github.com/korchasa/flowai/commit/4ec5488cc5c08d0aff1d1e6ce7890ed42beac30e))
* **AGENTS.md:** add TypeScript LSP plugin caveat for export ordering ([6551b41](https://github.com/korchasa/flowai/commit/6551b41af375670bc5dd35427b875035756d0c6b))
* **agents:** clarify TDD RED step scope ([df881c4](https://github.com/korchasa/flowai/commit/df881c4bd82fcd6140c84c87719f7ba8a19321fb))
* **agents:** reformulate session-start doc reading rule ([5b21688](https://github.com/korchasa/flowai/commit/5b21688e38296628b8b40d279d1c5b0bbf5ac54d))
* **agents:** update whiteboard references to per-session whiteboards directory ([d39e48c](https://github.com/korchasa/flowai/commit/d39e48c1f81bb8a862e8a907f9816839faaf450e))
* allow Russian in whiteboard.md ([8bde511](https://github.com/korchasa/flowai/commit/8bde511d10728ff15b72e150a59976ee2bfefc15))
* **bench:** enhance README with Docker isolation details and improved benchmark execution instructions ([be05f93](https://github.com/korchasa/flowai/commit/be05f937e77aa9a5e9983c68561d357e3b76b848))
* capture priming lessons from flowai-maintenance output-contract rework ([900dc84](https://github.com/korchasa/flowai/commit/900dc84fc6b5e85faf04481c9ccb5b5f60d53dd5))
* clarify documentation language requirements in RULE.md ([11520d5](https://github.com/korchasa/flowai/commit/11520d57412fe4ab5522a94605940aea7bbd05a7))
* clarify GIT_PAGER usage in task-commit.md ([f260fbf](https://github.com/korchasa/flowai/commit/f260fbfa73dd8c2bcbc01c065b6560feadcb3948))
* clean whiteboard — only remaining TODO items ([a97a033](https://github.com/korchasa/flowai/commit/a97a033c53867bb383a674ea683086280339a226))
* cleanup docs and tighten commit workflow guidelines ([33e1305](https://github.com/korchasa/flowai/commit/33e13057b104524068b44bd14a962daae87cb9ea))
* clear whiteboard after session ([cfd1531](https://github.com/korchasa/flowai/commit/cfd153154a3f6887f3c33f5a92e448e372423dae))
* **commands:** clarify commit and planning workflows ([7c1b725](https://github.com/korchasa/flowai/commit/7c1b725e86e111ab1fe582c7db2c3aa27bb2eb61))
* **commands:** sync task plan and do checklist ([2a5ff04](https://github.com/korchasa/flowai/commit/2a5ff04f215ff095507b76701e5a892df8a766c4))
* **cursor-desktop-guide:** add readonly field to subagent frontmatter schema ([8236012](https://github.com/korchasa/flowai/commit/8236012de0c2e81670710a3aae28445eea41e9cd))
* **cursor:** add task workflow docs and code style guidelines; remove legacy rules file ([217a4b1](https://github.com/korchasa/flowai/commit/217a4b1029da30eb92da10c5ce54254698d33ae2))
* delete CLAUDE.md ([0f4af28](https://github.com/korchasa/flowai/commit/0f4af283041a32cdbd7d96837a8f8256b22b13a8))
* enhance ides-difference documentation with dedicated AI ignore files and migration options for Claude Code ([3bf995e](https://github.com/korchasa/flowai/commit/3bf995e107c1e94ad97e00a1dd0a120d0634fb09))
* enhance README and AGENTS.md with developer workflow and agent reference ([b8b2333](https://github.com/korchasa/flowai/commit/b8b23338c44223623a1e4ad8ba43af5fbaf3a448))
* enhance README with comprehensive component lists and fixes ([231f8dc](https://github.com/korchasa/flowai/commit/231f8dcad37590d3ac52a86818e05de7dcd2f85b))
* enhance task planning guidelines in task-plan-with-qa.md ([2e01804](https://github.com/korchasa/flowai/commit/2e01804ae23c5f85c1764b35abecdd66875098da))
* enhance task-execute.md for improved clarity and consistency ([c5ef2ab](https://github.com/korchasa/flowai/commit/c5ef2ab06e207c05d49a15593e5d053c75159f72))
* expand documentation philosophy in README and update SRS ([1fbd6f9](https://github.com/korchasa/flowai/commit/1fbd6f994d705127bcb12d5ef42f33422ddb376b))
* expand GIT_PAGER examples in RULE.md ([e0ce7f5](https://github.com/korchasa/flowai/commit/e0ce7f5c98d439bccd650700f37652eb3e2de6c1))
* expand IDE hooks comparison and add contributor dev setup to README ([6794600](https://github.com/korchasa/flowai/commit/67946003e46c2af679417c2b2d87d06b20c87448))
* **framework:** add automation pack to AGENTS.md packs list ([58ba3fe](https://github.com/korchasa/flowai/commit/58ba3fec6c95f2abde645a61926d5b9d9ea9ebc0))
* **ides-difference:** add OpenAI Codex CLI data across all comparison sections ([ad71e7b](https://github.com/korchasa/flowai/commit/ad71e7b0374b570f8a67b61871fceddd4f774f15))
* **ides:** add session/conversation history storage comparison ([1930a92](https://github.com/korchasa/flowai/commit/1930a92110e7200d214b3218f04d8fd7f5a1de2c))
* **maintenance:** fix typo in todo_write tool name ([ca64313](https://github.com/korchasa/flowai/commit/ca64313dfae1f50a09737dac18b71247b8ede4bb))
* **maintenance:** remove explicit whiteboard.md filename references ([3296c6a](https://github.com/korchasa/flowai/commit/3296c6abb56fc6b73c9c392ef321acf4e8e0cc15))
* mark af-reflect as benchmarked in SRS ([0fa6b03](https://github.com/korchasa/flowai/commit/0fa6b03ad50890107e236e599ba4bacc475e294f))
* mark FR-14/15/16 criteria as done with evidence, clean up settings.json ([a7d60f4](https://github.com/korchasa/flowai/commit/a7d60f4ca3d83e89680dea72555414b38664e9b3))
* merge RND control primitives data into ides-difference.md and remove source ([b3c4960](https://github.com/korchasa/flowai/commit/b3c49601fba9da7605845d17d3a96a1ebac0e355))
* overhaul prompt engineering guides for instant and reasoning models ([a964437](https://github.com/korchasa/flowai/commit/a96443724975ecc646754372b8b8ce6fed8d6728))
* **readme:** simplify README description to refer to Cursor rules ([9bcb414](https://github.com/korchasa/flowai/commit/9bcb4146569de680d4fdb8e0a0a86ed6460c28f1))
* refine control primitives comparison documentation ([52025d5](https://github.com/korchasa/flowai/commit/52025d5615a7c4fe7fb644ffbf38194f6c94c1b8))
* refine task planning guidelines in task-plan-with-qa.md ([cc20c10](https://github.com/korchasa/flowai/commit/cc20c10fce285e6d029d04910db02ccb8a043e81))
* refresh IDE differences with footnotes and new sections ([a3dcb29](https://github.com/korchasa/flowai/commit/a3dcb2936eb493e8c9704f5ec35f49b187db7d10))
* reinforce GIT_PAGER usage in RULE.md ([62b134d](https://github.com/korchasa/flowai/commit/62b134d53dcf0db182f3d1c145e57d48f7c7842f))
* remove duplicate build-in-ide-tools.md (data already in ides-difference.md) ([3c2b305](https://github.com/korchasa/flowai/commit/3c2b305d1fbf804f3fff5d762acc403fdcf3ba4b))
* remove interactive clarification requirement and AskQuestion tool references ([0c3acf1](https://github.com/korchasa/flowai/commit/0c3acf11bbfc9987a7a92655cc9e175435cff805))
* remove obsolete RnD documents ([10f68e2](https://github.com/korchasa/flowai/commit/10f68e238b090eede02dba3754a8e883c14d75ef))
* remove outdated task planning guidelines from task-plan-with-qa.md ([3c89134](https://github.com/korchasa/flowai/commit/3c89134477f73086425b9d7b9b17d5fbc1202783))
* remove Russian language requirement from howto-write-in-informational-style and adjust task-review guidance to drop language constraint and revise negative-aspects wording ([45495aa](https://github.com/korchasa/flowai/commit/45495aa12ca575df3d60ca818d3be7f0ad960b2a))
* rename "Steps" section to "Todo List" in all command docs ([905b24d](https://github.com/korchasa/flowai/commit/905b24d6cae20a217c10893b32f65f7b906ad2ec))
* rename FR IDs from numeric to mnemonic format across codebase ([59251b6](https://github.com/korchasa/flowai/commit/59251b6c7bdc2c45507b185aac8f1620b2cb5dab))
* rename FR IDs from numeric to mnemonic format across codebase ([3ee77c7](https://github.com/korchasa/flowai/commit/3ee77c7be386c6b3db3f00c5fa61ea166c4fbd51))
* reorganize R&D documents and add new research notes ([3caad71](https://github.com/korchasa/flowai/commit/3caad71727ddb078fa4767acf25adba0481a863f))
* **requirements:** add FR-8 af-init, update FR-3/FR-6 status ([d16a22a](https://github.com/korchasa/flowai/commit/d16a22a0dc518bc4a1f8ec0b71c7622ac33f6081))
* **requirements:** mark FR-20.1–FR-20.11 as completed with evidence ([43048b2](https://github.com/korchasa/flowai/commit/43048b2a1d45e5f8f686c51bcd8090b4469c8085))
* resolve 7 contradictions across SRS, SDS, and AGENTS.md ([02b2116](https://github.com/korchasa/flowai/commit/02b2116dcc929da8850c897d381fc64e04e64d02))
* revise task-create-command documentation for clarity and structure ([82d1653](https://github.com/korchasa/flowai/commit/82d1653349d19d991031a16ac45c113bfc96b2ee))
* rewrite README with Assisted Engineering paradigm and multi-IDE focus ([54c9fcf](https://github.com/korchasa/flowai/commit/54c9fcf595bda4875eee701e24b9f2df9c8275ef))
* **rnd:** add Claude Code CLI feature analysis ([d510616](https://github.com/korchasa/flowai/commit/d5106165d5eb4f21a57233c5dfbb2feb3948bf1e))
* **rnd:** add Cursor subagent path to Custom Agents comparison ([7c795de](https://github.com/korchasa/flowai/commit/7c795debc928e06ad0b68e72601fa34ac45f3e13))
* **rnd:** add Hyperagents paper practical conclusions with evidence ([d7b9325](https://github.com/korchasa/flowai/commit/d7b93252d96b446a04537d14bf84eed74fdd104c))
* **rnd:** add superpowers plugin analysis ([2cbe489](https://github.com/korchasa/flowai/commit/2cbe48944e286fee7553889a972de01484c10a6a))
* **rnd:** drop outdated rnd notes ([3039037](https://github.com/korchasa/flowai/commit/3039037083202fd8c7cadb547e619a5b91e101f0))
* simplify CODE STYLE RULES for TypeScript ([c21dcc7](https://github.com/korchasa/flowai/commit/c21dcc7b1f45d4d75e6e0715be7e6c09b79281b1))
* **spec:** add draft spec for skill versioning feature ([24c3100](https://github.com/korchasa/flowai/commit/24c3100666e5632038447000eae1548885164169))
* **spec:** add skill versioning specification ([7996942](https://github.com/korchasa/flowai/commit/7996942e6069bafcf89d20db4aacec7c4d6d5f06))
* standardize Key Principles bullets in README with renamed categories (Stages, Rules, Documentation, Project Maintenance, Howto) ([e5405a6](https://github.com/korchasa/flowai/commit/e5405a6a9a83891558347075eaff0e80b4675ac3))
* sync documentation with current command set and workflows ([892eb45](https://github.com/korchasa/flowai/commit/892eb45e53772b52843e9698b404ba58a8bb1d3e))
* sync documentation with new commands ([0c0d4c7](https://github.com/korchasa/flowai/commit/0c0d4c76c6907a6fd8b95afbc53c96b2eb9b620a))
* **task-build-claude-md:** add manual execution restrictions and checklist to CLAUDE.md build guidance ([22b3db2](https://github.com/korchasa/flowai/commit/22b3db283d42c178ce383ba1d56ec33a211fbd37))
* **task-plan:** improve task planning workflow ([034f6e5](https://github.com/korchasa/flowai/commit/034f6e5cb812e51a1b80f36a00b35b10ccade8f8))
* update AGENTS.md generation instructions and checklist ([6b77f2f](https://github.com/korchasa/flowai/commit/6b77f2f3d7520d40441805474a4c0d25057bf366))
* update AGENTS.md with planning rules and dev commands ([b0fff37](https://github.com/korchasa/flowai/commit/b0fff37995b485e9f935f86b89498194cedec9f9))
* update available skills and commands in README ([39d7688](https://github.com/korchasa/flowai/commit/39d7688c9920cb8d9e81cabbb2587c1edc6335cc))
* update command list and count in project documentation ([4c4991d](https://github.com/korchasa/flowai/commit/4c4991dccb4890a23fef27b98453196215b81ec6))
* update command listings and remove references to non-existent run.ts ([0208b38](https://github.com/korchasa/flowai/commit/0208b38fb6e9772231b48deb566eafa5ed019f5b))
* update command references in design and README ([ce3597c](https://github.com/korchasa/flowai/commit/ce3597cebcc02aa0009dbc50c6614f92e8ccfa59))
* update control primitives comparison for cursor rules ([e0087fb](https://github.com/korchasa/flowai/commit/e0087fb25d9871b3c4455717e150d73e122e5b1e))
* update documentation guidelines in RULE.md ([81ec4b4](https://github.com/korchasa/flowai/commit/81ec4b4f95440231dfbfd2469c3e1a896db97f71))
* update FR-8, FR-10.8, FR-15.3, FR-16.3 statuses based on implementation audit ([9a16bda](https://github.com/korchasa/flowai/commit/9a16bda55a181b16a0d6b61f9b1bdf61a28249e4))
* update guide counts in requirements and design ([ce49029](https://github.com/korchasa/flowai/commit/ce49029722eb89d85d2674ba5b6d8ae1a43826cf))
* update IDE comparison — add plugin systems, remove Codex/Antigravity ([e395cdf](https://github.com/korchasa/flowai/commit/e395cdff5857fd93e30c40a57aab67a8289719ff))
* update IDE differences with Cursor Agent CLI findings and Claude Code details ([52400e0](https://github.com/korchasa/flowai/commit/52400e0e104a4a964acb3465fc83da1d9bf03d7e))
* update ides-difference and whiteboard ([f1d7e4d](https://github.com/korchasa/flowai/commit/f1d7e4d95587cd92373338eb5f0aa0048d090624))
* update planning commands and related documentation ([b53989c](https://github.com/korchasa/flowai/commit/b53989c3411c1ac6b4b75151bee7a5ecee2d6cf9))
* update project rules and readme ([dec2feb](https://github.com/korchasa/flowai/commit/dec2feb6fa47ec05bd715304a88ec8cc791abc83))
* update README and requirements for post-0.3.2 changes ([a757823](https://github.com/korchasa/flowai/commit/a757823323d6ced644379f93382776ef0085ef4a))
* update README for monorepo structure ([0c42c67](https://github.com/korchasa/flowai/commit/0c42c67fb96a095d3e65eb9f18db46ec8a413aee))
* update README to reflect pack system, add to doc hierarchy ([a9b3978](https://github.com/korchasa/flowai/commit/a9b3978891a0d62c24bb3f8c0cae9d42268365d0))
* update RULE.md to allow user language for notes ([5f9064b](https://github.com/korchasa/flowai/commit/5f9064b0e1618e054e5ed98d98a7477d76cd785c))
* update RULE.md to enforce GIT_PAGER usage ([2a8a563](https://github.com/korchasa/flowai/commit/2a8a563315da9271a93ce113b03fd2e627672ac2))
* update SDS with traceability model and agent name corrections ([16b8307](https://github.com/korchasa/flowai/commit/16b8307b71a283013a4c89530e2218d827225e63))
* update SDS with traceability model and agent name corrections ([f80fad1](https://github.com/korchasa/flowai/commit/f80fad1455e294575fbb31ca8bcaa154977241e4))
* update SRS and SDS for af-init and dev commands configuration ([82e31fc](https://github.com/korchasa/flowai/commit/82e31fc2c8d7901bc609ad13c56378112a14a977))
* update SRS format with requirement numbering and acceptance criteria structure ([443f92a](https://github.com/korchasa/flowai/commit/443f92aa5389e5b49954f13af60852f840e561a6))
* update SRS/SDS and add product vision ([b464e81](https://github.com/korchasa/flowai/commit/b464e81f9be6e52c8aa19ee2fa50b553ac5f9917))
* update SRS/SDS for single AGENTS.md architecture ([4b4a905](https://github.com/korchasa/flowai/commit/4b4a905cbce295f92e2d47637d4f56d3b51a741b))
* update task planning guidelines in task-plan.md ([c7b7772](https://github.com/korchasa/flowai/commit/c7b7772554426e5b79d10eb5b5909ddddd636614))
* update task-answer documentation for clarity and response handling ([0f63f49](https://github.com/korchasa/flowai/commit/0f63f49555c60ca4a5872d3c85f6a90a06762b24))
* update task-check-analyze and task-generate-agents command documentation ([ed35c23](https://github.com/korchasa/flowai/commit/ed35c236fd621cadd657dc0c825dde66fa36771a))
* update task-commit.md to enforce GIT_PAGER usage ([3684c1f](https://github.com/korchasa/flowai/commit/3684c1f921edad9f99e27bdbb0a4b5c2d5f4fa34))
* update task-execute.md to clarify documentation requirements ([76a5171](https://github.com/korchasa/flowai/commit/76a51713399f7ff54aca5af5db1c3c411a8686da))
* update TS strict code style rules to emphasize pure functions and immutability ([18f5710](https://github.com/korchasa/flowai/commit/18f57108fa80f2050512a299d67a176c6e463d1a))
* update whiteboard — ai-skel-ts removed from framework ([4a87a0f](https://github.com/korchasa/flowai/commit/4a87a0ff887e7d3c444586645ede21c909ea97c8))
* update whiteboard — P4 resolved ([c90b4d1](https://github.com/korchasa/flowai/commit/c90b4d17b67e6fc0608b8c44b805e5bdd4c85156))
* update whiteboard — P5 resolved ([2fca5ca](https://github.com/korchasa/flowai/commit/2fca5caaaaac8994ffbb0559b62b0ca09183740a))
* update whiteboard — P6 partially resolved ([4746643](https://github.com/korchasa/flowai/commit/474664321ea3d43454a04d63aaeb01362afe19f4))
* update whiteboard with deep research skill redesign plan ([d08fa20](https://github.com/korchasa/flowai/commit/d08fa200edc7ccb9165085721af5042e65eb089d))
* update whiteboard with packs plan, add plugin bundles comparison, remove stale spec ([bac6946](https://github.com/korchasa/flowai/commit/bac69460256f5c785138060af351c56d461752cd))
* **versioning:** add draft spec for per-skill semantic versioning ([4f95fe7](https://github.com/korchasa/flowai/commit/4f95fe76bfb9817c09aae77d5d7d6d6b76f0f038))


### Tests

* **af-init:** add idempotency benchmark scenario ([f24edaf](https://github.com/korchasa/flowai/commit/f24edaf687c71c41261e6548725fec5661061a63))
* **bench:** add adapt-all benchmark for full primitive adaptation ([c466f6f](https://github.com/korchasa/flowai/commit/c466f6f875174c18a1fd6df760c15b9a27dd60c9))
* **bench:** add af-init benchmarks and fix runner ([fc90452](https://github.com/korchasa/flowai/commit/fc90452b388a2196e71b3866fa64081257ba6fe1))
* **benchmarks:** add auto-docs scenarios and .flowai.yaml config ([2bc7fdb](https://github.com/korchasa/flowai/commit/2bc7fdbf0e038d96e26c7307bcae459346b645d8))
* **cli:** add commands field to FlowConfig fixtures in main_test ([46c43cc](https://github.com/korchasa/flowai/commit/46c43cc5c1b2c306a85dfe15a722185187eff155))
* **flow-review-and-commit:** add suggest-reflect benchmark scenarios ([83b00a9](https://github.com/korchasa/flowai/commit/83b00a9714c013136d23ffa8d846a723686fe37b))
* migrate benchmarks and skills to single AGENTS.md ([fe3624b](https://github.com/korchasa/flowai/commit/fe3624b21c633a1f0119c9a680a36bfc0ddf640a))


### Chores

* add dev agents/skills, cleanup stale hook references ([4f89652](https://github.com/korchasa/flowai/commit/4f896520863809fcfbc6f80cb663fdfe6947f473))
* add session-init-docs hook config, format memory files ([2bd090c](https://github.com/korchasa/flowai/commit/2bd090cd67a1e490d949877b2504cadae0810e74))
* add worktrees configuration ([985a756](https://github.com/korchasa/flowai/commit/985a75672783c4022109a1c161d4616a7d084400))
* **benchmarks:** tune scenario timeouts, interactive mode, and params ([cfc7031](https://github.com/korchasa/flowai/commit/cfc703179b561d6ec739ad395026ce005589d98b))
* cleanup obsolete rules and update task command instructions ([6034fca](https://github.com/korchasa/flowai/commit/6034fca04ca56796ac5349f842468025e3e8649e))
* **commands:** move build CLAUDE to alpha draft ([107cdfe](https://github.com/korchasa/flowai/commit/107cdfec04029fdb868d0e6fe7652caf9e4dfbb7))
* configure sessionDocs for session-init-docs hook ([b8ef50f](https://github.com/korchasa/flowai/commit/b8ef50fa584fb462b806159db1408ddc82b354e8))
* configure sessionDocs for session-init-docs hook ([6796908](https://github.com/korchasa/flowai/commit/6796908beb3b1de9c015c1b4f50b7a9c759213d2))
* **cursor:** update commands and add Dockerfile rules ([773c1d1](https://github.com/korchasa/flowai/commit/773c1d18be321c504786a8769690dfbebaccc46b))
* **framework:** update flowai framework ([a5ab3d6](https://github.com/korchasa/flowai/commit/a5ab3d6f15859a6bb275fa0ba7429aeb42253066))
* **framework:** update flowai framework ([6f9d2c9](https://github.com/korchasa/flowai/commit/6f9d2c9de3b0dc055e6658504baad39c53f18442))
* **framework:** update flowai framework ([7421bc6](https://github.com/korchasa/flowai/commit/7421bc6950ee4ad375bfa657fe060c4b8d0a4af5))
* **framework:** update flowai framework ([7cd006f](https://github.com/korchasa/flowai/commit/7cd006f55db7b905485a2dcb0c2447aae41723f2))
* **framework:** update flowai framework to 0.4.18 ([7af3b2f](https://github.com/korchasa/flowai/commit/7af3b2f6b742da38c9be2bba8d93deed68098a03))
* gitignore pipeline runs and update flowai config ([48807b4](https://github.com/korchasa/flowai/commit/48807b443b677d1daf43ee00d25d7e766e6f19b0))
* maintenance sweep — refactor trace.ts, fix design.md, add AGENTS.md and JSDoc ([db8f09c](https://github.com/korchasa/flowai/commit/db8f09cf917098faab49bb086fabdd269eaea734))
* **release:** 0.3.0 ([c30b32d](https://github.com/korchasa/flowai/commit/c30b32d76d2bcebbe3f8334836ae05cb4f3b0033))
* **release:** 0.3.1 ([bde8398](https://github.com/korchasa/flowai/commit/bde83987a6af4f654734fde305b9073fec72d3d0))
* **release:** 0.3.2 ([6dda833](https://github.com/korchasa/flowai/commit/6dda833ef48a66724c91abdd924c10048dcd9421))
* **release:** 0.3.3 ([961e332](https://github.com/korchasa/flowai/commit/961e332c3c27c8ce047cd07ca242461aaff8ebb8))
* **release:** 0.3.4 ([c7e9ec2](https://github.com/korchasa/flowai/commit/c7e9ec2b3b9b2ba2b2f8d0d863340fc62b843254))
* **release:** 0.3.5 ([850f04f](https://github.com/korchasa/flowai/commit/850f04fedeef32f5e1d1b5f43346ef72e24fbe77))
* **release:** 0.3.6 ([d36188f](https://github.com/korchasa/flowai/commit/d36188fc214be24fec1daa9ff45b0729ab37d798))
* **release:** 0.3.7 ([781552b](https://github.com/korchasa/flowai/commit/781552b0708d7ff4a086675c3bd9a5dbc5de7852))
* **release:** 0.3.8 ([0f1e134](https://github.com/korchasa/flowai/commit/0f1e134980341562285594881c93fa286b347ae1))
* **release:** 0.3.9 ([d9f4214](https://github.com/korchasa/flowai/commit/d9f42149d46bf71678ce4031cc6c86b730c20882))
* **release:** 0.4.0 ([5874b03](https://github.com/korchasa/flowai/commit/5874b03c0987ca416caabb61dbba4ff79426e763))
* **release:** 0.4.1 ([109f7b4](https://github.com/korchasa/flowai/commit/109f7b4822f01bcc33145bdc0b7557bda7c3a43e))
* **release:** 0.4.10 ([1c93bd3](https://github.com/korchasa/flowai/commit/1c93bd3222034ef079577c4de972d5c5894293a9))
* **release:** 0.4.11 ([b2ffdfa](https://github.com/korchasa/flowai/commit/b2ffdfa6a27689b9c642faa477f6c6bc1c941421))
* **release:** 0.4.12 ([56181c2](https://github.com/korchasa/flowai/commit/56181c2a1db5863fd6b742db86165f2e2b50bf29))
* **release:** 0.4.13 ([4575b2c](https://github.com/korchasa/flowai/commit/4575b2c933fc66bfdd776d0a99fcd5dd410102b7))
* **release:** 0.4.14 ([15f62ac](https://github.com/korchasa/flowai/commit/15f62ac4b3d675a85b23c00f57cf670f81b7272a))
* **release:** 0.4.15 ([15b26da](https://github.com/korchasa/flowai/commit/15b26da719482ddd482d1652d57dfa1f902a46b2))
* **release:** 0.4.16 ([b483111](https://github.com/korchasa/flowai/commit/b483111c748d54de8bd0dbac5525e601f695df0f))
* **release:** 0.4.17 ([a0b2102](https://github.com/korchasa/flowai/commit/a0b2102d6d6c57d6783ed693ef1d28ef279c01bd))
* **release:** 0.4.18 ([bceaf83](https://github.com/korchasa/flowai/commit/bceaf834783e883786cea92cc4b260715e17dfae))
* **release:** 0.4.19 ([5405447](https://github.com/korchasa/flowai/commit/54054470d22ad46736f80e62b21b5c58e7334534))
* **release:** 0.4.2 ([5481251](https://github.com/korchasa/flowai/commit/548125117ca5e1359559eeaed70da444c8de4e4d))
* **release:** 0.4.20 ([d9aef6b](https://github.com/korchasa/flowai/commit/d9aef6b4f31fc39586592653e87d927d4f94a06d))
* **release:** 0.4.3 ([e1b6b60](https://github.com/korchasa/flowai/commit/e1b6b600323f2f06fdbcabede1c676ad476aaf9e))
* **release:** 0.4.4 ([0037be2](https://github.com/korchasa/flowai/commit/0037be2c5441214b53152ad280e40a60037008c5))
* **release:** 0.4.5 ([bd95cc6](https://github.com/korchasa/flowai/commit/bd95cc62d0c75a4cdcadb892dd5760d2f571770f))
* **release:** 0.4.6 ([fa10fe9](https://github.com/korchasa/flowai/commit/fa10fe9ce2d1c50f5039ea813d769151cde332ad))
* **release:** 0.4.7 ([cadaf24](https://github.com/korchasa/flowai/commit/cadaf249aa1574bd2c45f6054448e10087e6238f))
* **release:** 0.4.8 ([4a05557](https://github.com/korchasa/flowai/commit/4a05557a45666b0aaf4049e420a88ce0dbcf3932))
* **release:** 0.4.9 ([5b8ad48](https://github.com/korchasa/flowai/commit/5b8ad48c054d6de27f6116ecf18d7b3ab858e30e))
* **release:** 0.5.0 ([455aaa6](https://github.com/korchasa/flowai/commit/455aaa6a0e8d05ac99985dcdec1e0f07dd684f9a))
* **release:** 0.6.0 ([e76c18d](https://github.com/korchasa/flowai/commit/e76c18d7c303dfc52ab15f1cd2ffc5721b1357a8))
* remove .claude/ from tracking and add to .gitignore ([96ec644](https://github.com/korchasa/flowai/commit/96ec644e427cad4e9180d2ea9f53420c65f12443))
* remove .flowai/runs/ from tracking ([02aa0d2](https://github.com/korchasa/flowai/commit/02aa0d261eb9314560ee54dcdd6f235cc4f71f17))
* remove deprecated commands and rules ([d35ff91](https://github.com/korchasa/flowai/commit/d35ff9159dd3ab3a1aad1d920f31f9185330023d))
* remove deprecated settings.json and whiteboard.md files ([099dec0](https://github.com/korchasa/flowai/commit/099dec056c3e366f9a1da06cb335f3fa3b12b7b9))
* remove flowai-example and prevent re-creation ([f65bed4](https://github.com/korchasa/flowai/commit/f65bed4108857fa9fb6524de9e11014ad56b2e58))
* remove obsolete R&D tasks format documentation ([96bb277](https://github.com/korchasa/flowai/commit/96bb27799fc03f5cf2908594fc60acc257235652))
* remove write-skill command ([c099095](https://github.com/korchasa/flowai/commit/c099095c935357ec322262b508143f071f2adc90))
* **repo:** collapse legacy three-file AGENTS.md layout ([b6c75af](https://github.com/korchasa/flowai/commit/b6c75af51760e13d9e132d0466beac35c0d1f78a))
* **scripts:** add IDE environment detection utility script ([c5566c0](https://github.com/korchasa/flowai/commit/c5566c03fc9b63c876057b464dc08708d86aa759))
* sync framework skills/agents via flow-cli ([2a6db9a](https://github.com/korchasa/flowai/commit/2a6db9a070f47c0b15cdfbb7571856a393e56e7b))
* update .gitignore and add .cursorignore ([800f44a](https://github.com/korchasa/flowai/commit/800f44a1c90cba60be40b2eb276b975bc197d8d9))
* update .gitignore and enhance README with new command descriptions ([8ec97a5](https://github.com/korchasa/flowai/commit/8ec97a5e846b701f2281f0b3bf3fd1a0158f7e66))
* update .gitignore to ignore .vscode ([553c382](https://github.com/korchasa/flowai/commit/553c382ca7bccc677a06bb090e1ef063719fbde3))
* update .gitignore to ignore documents directory ([5a4ee0b](https://github.com/korchasa/flowai/commit/5a4ee0b277047079e8adbfd1568aec1a9acf0a16))
* update flow-cli submodule (PATH docs) ([70671e8](https://github.com/korchasa/flowai/commit/70671e8a28ced0714b03de75ec9b1672bb5c9cdd))
* Update project files and add README.md ([1cb69ba](https://github.com/korchasa/flowai/commit/1cb69baace274ed8c00a131309d265363257540b))
* update repo scaffolding and cleanup ([324ce4e](https://github.com/korchasa/flowai/commit/324ce4e59a416475269a60151340184a93f0d25b))
* update repo URL korchasa/flow → korchasa/flowai ([6b348ac](https://github.com/korchasa/flowai/commit/6b348acb1c1ac10603e671a1075e9cb4d5ae7c15))
* **vscode:** remove .vscode/settings.json ([5fedb82](https://github.com/korchasa/flowai/commit/5fedb82e652d8bedebe20b949679520c79d28e48))


### Code Refactoring

* adapt trace generator to tasks.guru style and colors ([8590369](https://github.com/korchasa/flowai/commit/85903695892c7c1e733e8411da3dd8a4626f1dd8))
* add flowai- prefix to all framework hooks and agents ([ff68b45](https://github.com/korchasa/flowai/commit/ff68b4590a817e4f8a3f5dcaa73acb5b1ec71907))
* **af-commit:** simplify atomic commit rules for logical grouping ([bee11e6](https://github.com/korchasa/flowai/commit/bee11e6a08c86747139e0702e2bd35446e33c275))
* **af-commit:** update commit rules and instructions ([410140e](https://github.com/korchasa/flowai/commit/410140e5238b96a78e89b26c70b2940c93935655))
* **af-plan:** deduplicate planning rules, reference AGENTS.md ([cc5cabd](https://github.com/korchasa/flowai/commit/cc5cabde74de02552bd696e506cd87fd9a70d011))
* **agent:** restrict flowai-skill-adapter to Bash-only tools ([c651385](https://github.com/korchasa/flowai/commit/c651385ab48d982a9fd122b9fcf183125987ce70))
* **agents:** remove explicit model declarations from agent frontmatter ([db909cc](https://github.com/korchasa/flowai/commit/db909ccfd114540f36c57d3425dcf2ac4db2cb47))
* **agents:** restructure to per-IDE subdirs with frontmatter validation ([8684dbb](https://github.com/korchasa/flowai/commit/8684dbb71f71d9d450b8540332fc8da27fd14894))
* **agents:** update flow-skill-executor ([8f15742](https://github.com/korchasa/flowai/commit/8f15742a5d591f657227b6d89794f4da83bd0ade))
* **benchmarks:** expand benchmark coverage and compress docs to reference benchmarks ([2f6cdd0](https://github.com/korchasa/flowai/commit/2f6cdd07a44bbf0947a442fae42459cd4c5e0ce4))
* **benchmarks:** improve judge evidence, fix score calculation, add safety ([4b3b547](https://github.com/korchasa/flowai/commit/4b3b5474c43a6490c27c53b102609ec8b5c7e49c))
* **benchmarks:** migrate to @bench/ import map and clean up checklist types ([824c363](https://github.com/korchasa/flowai/commit/824c3636e27cb211667db77320ad90bb19f16b37))
* **benchmarks:** require agentsTemplateVars, remove legacy agentsMarkdown ([d46ca49](https://github.com/korchasa/flowai/commit/d46ca49ebc94ef322596b4cecf5e0b31ae4f3fde))
* **benchmarks:** split trace.ts into modular architecture ([bf9eb68](https://github.com/korchasa/flowai/commit/bf9eb686ee9f043fdd1bb0c5cb8eba1f1c5eba88))
* **catalog:** remove flow-execute and flow-plan agents ([8162464](https://github.com/korchasa/flowai/commit/8162464265cb46c0ebc6b29263394c345027e10d))
* **catalog:** remove flow-skill-debug-by-playwright ([c2d338d](https://github.com/korchasa/flowai/commit/c2d338dbcc43360e7530e411aef137df21799150))
* **catalog:** update flow-do, flow-engineer-subagent, flow-execute, flow-auto skills ([a8599b5](https://github.com/korchasa/flowai/commit/a8599b5ca9a0d24216a44b767c482571a933f081))
* **catalog:** update flow-init skill and AGENTS template ([e583524](https://github.com/korchasa/flowai/commit/e583524296d121f4d822c91dd1d760b2b5829e43))
* **catalog:** update flow-maintenance and flow-reflect skills ([765eba9](https://github.com/korchasa/flowai/commit/765eba96b3cc223d6818622130c4dfb117715de9))
* **catalog:** update flow-skill guides ([7fd2976](https://github.com/korchasa/flowai/commit/7fd2976ae6dcc11adc20629ab6377923c47ccab1))
* **cli:** extract local sync into standalone deno task ([cf13de9](https://github.com/korchasa/flowai/commit/cf13de94d47a324d537ba12de7032647b6ccb82d))
* **cli:** split sync.ts god object into focused modules, fix docs ([0ee0fd2](https://github.com/korchasa/flowai/commit/0ee0fd22f7dbfb8576f190fd60fdb42d52c28edf))
* co-locate benchmarks with skills (FR-7.1) ([f704102](https://github.com/korchasa/flowai/commit/f704102bd599770b79f23926c009fec19d083f6b))
* **commands:** consolidate planning workflows and enhance GODS framework ([14a4afa](https://github.com/korchasa/flowai/commit/14a4afabaddc66226163d529d529ab208891f0b5))
* **commands:** drop task prefix from command files ([8ca231b](https://github.com/korchasa/flowai/commit/8ca231b9c35c736c3c2a6f705e497aa09b447613))
* **commands:** integrate BED-LLM algorithm details into workflow steps ([e9664e0](https://github.com/korchasa/flowai/commit/e9664e0c464896522e821b1dbd2fe6424b6fce50))
* **commands:** remove AskQuestion tool references ([730f2c4](https://github.com/korchasa/flowai/commit/730f2c4c56b7d56da062bbb2feca6a4499f9e1d9))
* **commands:** remove plan-and-execute command ([4c7b591](https://github.com/korchasa/flowai/commit/4c7b5914569bebf6e3eee4e07479af2fe83020a6))
* **commands:** remove unused command files and update documentation ([7285577](https://github.com/korchasa/flowai/commit/72855774b208b163700dc83e0a81c6924aec4fc2))
* **commands:** rename alpha-task-build-claude-md to task-build-agents-md ([3407e1a](https://github.com/korchasa/flowai/commit/3407e1a8ecb41a38c8c368ed113f5d2732855284))
* **commands:** rename validation checklist to verification ([8e55e48](https://github.com/korchasa/flowai/commit/8e55e4872fd53fec8d7f5bbeec8e7ebe48f1d182))
* **commands:** reorganize investigation and analysis workflows ([7238aab](https://github.com/korchasa/flowai/commit/7238aab0f07ed6db9e50ed4225ffe128746da229))
* **core:** remove flowai-executor agent ([7b133a3](https://github.com/korchasa/flowai/commit/7b133a3ae7366885648a74589f6a91e603a5398a))
* **cursor:** convert GODS rule to how-to guide ([673c88d](https://github.com/korchasa/flowai/commit/673c88d3698c24a5c1574ee8f89846ca53fda824))
* **devcontainer-skill:** replace Keychain auth-forwarding with fully manual auth policy ([0ba0f89](https://github.com/korchasa/flowai/commit/0ba0f89ce97bb4b447e2daf5403e824082799483))
* **devcontainer:** align project config with new Auth Policy and SKILL.md rules ([e670d62](https://github.com/korchasa/flowai/commit/e670d6253126498a82af3d3a66de98c497da0a3f))
* **docs:** remove standalone vision.md, consolidate into AGENTS.md ([c1e2dfc](https://github.com/korchasa/flowai/commit/c1e2dfcaa4fa1124cbf8f99ce26e57a57fff661f))
* extract experiments subsystem to flowai-experiments repo ([b3b20e9](https://github.com/korchasa/flowai/commit/b3b20e9ec43dbf7c83a5d51bd1c9f83dfdd436e7))
* **extract-claude-code-prompt:** support JS bundles and add helper scripts ([398bbe6](https://github.com/korchasa/flowai/commit/398bbe62c618c8b82d65ab1e91633e22a56a98ea))
* **flow-init:** make TDD commands in AGENTS.template generic ([8e9ab34](https://github.com/korchasa/flowai/commit/8e9ab34e089b002acb79faed1c3e99c7b2b8c004))
* **flow-init:** merge analyze/inventory/verify into single script output ([f77ea17](https://github.com/korchasa/flowai/commit/f77ea1723bbc53c8f6700d57210511cef3decda2))
* **flow-init:** replace manifest-driven generation with agent-native approach ([f7f6a07](https://github.com/korchasa/flowai/commit/f7f6a079305407a4eaf618ed6140b3ab897ed4e3))
* **flowai-maintenance:** deliver findings inline instead of saving to task file ([c4e0a8a](https://github.com/korchasa/flowai/commit/c4e0a8ab4ddc3070d0199e8c861eb44506054b07))
* **framework:** merge three AGENTS.md templates into one ([598cf82](https://github.com/korchasa/flowai/commit/598cf8203871ae1b85de78a2d903d6aca90121bf))
* **framework:** remove adapted frontmatter field ([a68fd1b](https://github.com/korchasa/flowai/commit/a68fd1bde4b839d33a70663e809f1f0bafcf9d25))
* **framework:** remove flow-skill-ai-skel-ts (moved to ai-skel-ts library) ([fa261d5](https://github.com/korchasa/flowai/commit/fa261d5bb3d233e980da0787454e129e2124b4e1))
* **framework:** split commands from skills into sibling dirs ([9da6089](https://github.com/korchasa/flowai/commit/9da608954a2a7e6a6fdf50dd4268bebbd71b0636))
* **install:** remove shell bootstrap and fix process hang on exit ([8cad430](https://github.com/korchasa/flowai/commit/8cad430f7d8a999c6874f6db0a15a95bd7193288))
* merge flow-cli submodule into monorepo ([eb6d983](https://github.com/korchasa/flowai/commit/eb6d9836023e7e10b837136fa202726e4a34bbe1))
* **pipeline:** add flowai- prefix to all pipeline pack primitives ([84ee35f](https://github.com/korchasa/flowai/commit/84ee35f085855be5973391558ed45777e51d3507))
* **pipeline:** rename .flow/ to .flowai/ and move engineer-pipeline skill ([40fb00f](https://github.com/korchasa/flowai/commit/40fb00fcd2e3cd46bcd11545d4acf333b77d9eb4))
* **pipeline:** rename automation→pipeline pack, inline PM into orchestrator, fix test-fitting in benchmarks ([f30fd9a](https://github.com/korchasa/flowai/commit/f30fd9a1f44fec9ffac3d1f6c9bdab4860e606ff))
* **project:** reorganize file structure into .cursor/ directories ([8b46177](https://github.com/korchasa/flowai/commit/8b46177de97a71f3a7690b2b1174a53837993a24))
* reclassify skill types — engineer→skill, setup→setup-agent ([ff1b347](https://github.com/korchasa/flowai/commit/ff1b347c79f9e6fef07df744478cd2687b034cd5))
* remove flowai-session-init-docs hook and sessionDocs config ([ad526bd](https://github.com/korchasa/flowai/commit/ad526bdececba156230eab2249f4984fc6e481ab))
* remove flowai-session-init-docs hook and sessionDocs config ([0e01977](https://github.com/korchasa/flowai/commit/0e0197786becaa6b84dda0a76b092b0aad8bff72))
* remove lint-on-write and test-before-commit from framework hooks ([487f4dc](https://github.com/korchasa/flowai/commit/487f4dc813066f48fe9e05c45007444bd8a1a279))
* remove lint-on-write and test-before-commit from framework hooks ([2ebe66e](https://github.com/korchasa/flowai/commit/2ebe66e3ce592e21276c1835dda95b1cf789e2d7))
* remove pipeline pack and all references ([1b2004a](https://github.com/korchasa/flowai/commit/1b2004a0bd9cc83a3f381ebcfc64f67d815eeeea))
* remove settings.json to simplify configuration ([f73499b](https://github.com/korchasa/flowai/commit/f73499b0aa7488bf1984f847cdb8d690467a94d0))
* rename af-* prefix to flow-* ([da1e32b](https://github.com/korchasa/flowai/commit/da1e32b2ab7e84a6fba9e470fc5071e9f14058dd))
* rename agents to flow-* convention and update references ([91023e2](https://github.com/korchasa/flowai/commit/91023e2799d3619061e95fd2069fb810c255eb21))
* rename AssistFlow to flowai across the project ([a4ec268](https://github.com/korchasa/flowai/commit/a4ec26892799004667c246b0bf6377a6999ce091))
* rename catalog/ to framework/ ([f6ab187](https://github.com/korchasa/flowai/commit/f6ab1876a070aa6391acaf3433cdf878a2970963))
* rename create-deno-scripts command to create-scripts ([649ccd4](https://github.com/korchasa/flowai/commit/649ccd4f089aa1909cdf5b780a85aa6a5f0e7da5))
* rename Deno skills to follow flow-skill-* convention ([01d8ca8](https://github.com/korchasa/flowai/commit/01d8ca8161ec64998b3a9e517ef309ec078cb0d9))
* rename flow-cli → flowai ([218bdc5](https://github.com/korchasa/flowai/commit/218bdc5f2c21a50b9ea0579a8f7acc622348e1d6))
* rename test files to Deno _test.ts convention ([8cc402f](https://github.com/korchasa/flowai/commit/8cc402f3b73b8f0e0bb1d8e335b03df3e97f2af0))
* rename whiteboards to tasks, flowai-spec to flowai-epic ([64f8f8f](https://github.com/korchasa/flowai/commit/64f8f8f94170f8bbfde2c6740a5577da83d5929a))
* replace flow-skill-configure-strict-typescript with setup-code-style ([7938015](https://github.com/korchasa/flowai/commit/7938015af66ee825781f95bf21dd998f3a1a30f9))
* replace session-start doc reading with per-skill lazy SRS/SDS instructions ([edd64d3](https://github.com/korchasa/flowai/commit/edd64d344f87085626d668db6c9ebefadbfda78f))
* **rules:** migrate .mdc files to directory-based RULE.md structure ([be73683](https://github.com/korchasa/flowai/commit/be73683abbd9aa3a44fab4d251ae35b7d1c4d261))
* **rules:** remove iOS-specific requirements from main-example rule ([b901ab4](https://github.com/korchasa/flowai/commit/b901ab45d0d2137738f88c36a276ca1b3fbcaabf))
* **scripts/benchmarks:** remove three-template runner branches ([0f5f754](https://github.com/korchasa/flowai/commit/0f5f7541864000390a06ddc9ef36059c229ae2c4))
* simplify .gitignore by consolidating .claude entries ([a593022](https://github.com/korchasa/flowai/commit/a5930228b147d88ba02f6426cf88259230d50911))
* **skill:** make extract-claude-code-prompt binary-only and external ([b1cc937](https://github.com/korchasa/flowai/commit/b1cc93715498b09f1eb7ae55a5552f3ee72cc871))
* **skills:** generalize task management tool description ([1754223](https://github.com/korchasa/flowai/commit/17542235b7639056f451f667d6644129b765f9be))
* **skills:** make flowai-init/flowai-update stack-agnostic for command configuration ([abdea22](https://github.com/korchasa/flowai/commit/abdea229adf4b188d566737befc69a3276271ae4))
* **skills:** remove flow-do and flow-execute, superseded by AGENTS.md rules ([c8fde03](https://github.com/korchasa/flowai/commit/c8fde033a67f5b1f6e01abdd5c25587e6481bfd5))
* **skills:** remove obsolete flow-auto and flow-convert-cursor-to-claude skills ([d55f608](https://github.com/korchasa/flowai/commit/d55f60894401c769e8074efb59a5e99358232de3))
* **skills:** rename flow-skill-manage-github-tickets-by-mcp → flow-skill-manage-github-tickets ([54553c3](https://github.com/korchasa/flowai/commit/54553c319dd430bcb5e992cfcf1cdbe01b56489d))
* **skills:** rename flow-skill-playwright-cli → flow-skill-browser-automation ([8e2ba57](https://github.com/korchasa/flowai/commit/8e2ba5792e3e1c5fdbb75fd63606ea8ce863b4a2))
* streamline task-create-command.md for clarity and structure ([c806078](https://github.com/korchasa/flowai/commit/c806078f49f42ffaf2d67afb95c3c2b1af53d62a))
* **task-link:** create per-item symlinks from .dev/ and framework/ into IDE dirs ([b3e7c66](https://github.com/korchasa/flowai/commit/b3e7c66981fcb860512702b422eabdf243f2e8a0))
* update do command steps for clarity and verification ([cf48c4c](https://github.com/korchasa/flowai/commit/cf48c4c3bb2edf29a62a6cc7b20e34e42ca2a914))
* update fix attempt rules to use 5-why analysis ([7ce1578](https://github.com/korchasa/flowai/commit/7ce15785f937abc39c87f6406ac4f0a1ebe36d8a))


### Styles

* **agents:** normalize markdown formatting in agent definitions ([b1bc8d1](https://github.com/korchasa/flowai/commit/b1bc8d1ece5b9a489ed20b1f0866063e8e31c720))
* apply deno fmt formatting ([d6753be](https://github.com/korchasa/flowai/commit/d6753bec8f2bfe689bc054e8dbd4dc41e2967a14))
* **benchmarks:** apply deno fmt formatting ([5e4d78d](https://github.com/korchasa/flowai/commit/5e4d78ddfb317936c46d11f70a98842b1d05406c))
* **benchmarks:** fix quote consistency in consolidate scenario ([3b8d006](https://github.com/korchasa/flowai/commit/3b8d006f800ecf9a387451aca5d134dd780589f0))
* **cli:** apply deno fmt to hooks.ts and migrate.ts ([6f8dd80](https://github.com/korchasa/flowai/commit/6f8dd805de856540f39ec0a721c589760a715e44))
* **cli:** fix formatting after merge conflict resolution ([ed79a16](https://github.com/korchasa/flowai/commit/ed79a16e90b596b4893e81165ebc2d5d5f91877b))
* **cursor:** add dependency injection rules for TypeScript classes ([e388495](https://github.com/korchasa/flowai/commit/e38849505fd91190b351563d48cc247882500d64))
* **cursor:** unify headings and formatting in rules and commands ([f6eedc5](https://github.com/korchasa/flowai/commit/f6eedc5be477f69ecc409f9fc061ffb3d2189c01))
* fix trailing whitespace in deno-cli skill ([b1ba46c](https://github.com/korchasa/flowai/commit/b1ba46c6ceff064af92e8bd01fa59266bc1b07bf))
* format benchmark code ([0136679](https://github.com/korchasa/flowai/commit/0136679876e3bc161e21ebafb9fb25685f578faa))
* format cursor skills and agents documentation ([8dc8693](https://github.com/korchasa/flowai/commit/8dc869338c0b2c0dcbea1620028d1d14db63b3d4))
* reformat HTML assets for current Deno fmt rules ([d70d0e4](https://github.com/korchasa/flowai/commit/d70d0e4e422408f24a4391afcc26bdad81e5a17c))
* reformat HTML assets for Deno 2.7.11 fmt rules ([58aec09](https://github.com/korchasa/flowai/commit/58aec0920bbf386f6f381c04df3446a0ac54de7e))
* remove backticks from todo_write in SKILL.md files ([4e62f0d](https://github.com/korchasa/flowai/commit/4e62f0d908ecdfce3857640d4209755400ebe4cb))
* remove emojis from benchmark writing skill ([f72e456](https://github.com/korchasa/flowai/commit/f72e4563ac51d753f85fdf0fc6228a0e8ac90404))
* sync .claude/ from framework and apply formatting fixes ([bec1efb](https://github.com/korchasa/flowai/commit/bec1efbcde39f19cbb59549447fc19b5268d7cc9))

## 0.6.0 (2026-04-12)


### ⚠ BREAKING CHANGES

* **framework:** framework/core/assets/ no longer ships
AGENTS.documents.template.md or AGENTS.scripts.template.md.
pack.yaml `assets:` map is now single-entry. Downstream
projects must run `/flowai-update` to collapse their legacy
three-file AGENTS.md layout; `flowai-update` detects the
legacy layout and guides a per-file confirmation merge.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
* All skill names changed from af-* to flow-*.
Commands like /af-commit are now /flow-commit.

Co-authored-by: Cursor <cursoragent@cursor.com>
* **rules:** Rule files moved from .mdc extension to RULE.md in directories.
Cursor IDE will automatically detect and load rules from new structure.

### Features

* add 'fail fast' strategy to AGENTS rules ([8557845](https://github.com/korchasa/flowai/commit/855784514d0a54f89cfa03ee9141a3ec263cedc1))
* add af-skill-generate-code and context-inefficiency benchmark scenario ([bcd1d50](https://github.com/korchasa/flowai/commit/bcd1d5062dc608217a35a8056c906dfb13d2dac6))
* add Cursor desktop and OpenCode guides to skills catalog ([ed5718e](https://github.com/korchasa/flowai/commit/ed5718eff822af1921085dfc0479fcc17571df05))
* add extract-claude-code-prompt skill for prompt reverse-engineering ([1b5f4c2](https://github.com/korchasa/flowai/commit/1b5f4c29c96df898e5c13bd99255004537646a53))
* add flow-skill-playwright-cli and update requirements ([e1321c1](https://github.com/korchasa/flowai/commit/e1321c1a032451e2c11b316686e2d8196494e5d9))
* add how-to guide for writing DEP ([723de86](https://github.com/korchasa/flowai/commit/723de86a6d92ad7a6aeeb705ff7a44b4a9d6e414))
* add new commands and enhance existing development workflows ([0926ab2](https://github.com/korchasa/flowai/commit/0926ab25351fc036d8dee32dcb4fecf8f0d2919c))
* add QA command for task verification and cleanup ([73ce2d0](https://github.com/korchasa/flowai/commit/73ce2d0e30f462f8b5d7d67b3bfa7182bd58a8db))
* add reflect command ([27488f2](https://github.com/korchasa/flowai/commit/27488f2d26e8c576dbf4e6cd8736aafe06f91bf7))
* **af-engineer-skill:** add references and scripts ([576ec4d](https://github.com/korchasa/flowai/commit/576ec4dd92b77567d914af0cfc0d7f7e19d25687))
* **af-engineer-subagent:** add subagent engineering skill ([fad0b60](https://github.com/korchasa/flowai/commit/fad0b6070728ddf89eb75700ee195d2e1907a0ca))
* **af-init:** add component inventory and dev commands configuration ([aa42252](https://github.com/korchasa/flowai/commit/aa422520cee9383c5fd293b6d359b26e4ce93233))
* **af-init:** add standard interface commands to project template ([907de72](https://github.com/korchasa/flowai/commit/907de72a23c2a51e199542d77986b72ee8bba5f2))
* **af-init:** improve brownfield workflow and agent template ([70df9b3](https://github.com/korchasa/flowai/commit/70df9b38999f2a91f4ab26fc5acef3454f0851e5))
* **af-init:** move documentation generation from script to agent ([fa66a4b](https://github.com/korchasa/flowai/commit/fa66a4bae492ed1c047de9c6adf3337f4b21ad68))
* **af-init:** preserve PROJECT_RULES on AGENTS regeneration ([82d5968](https://github.com/korchasa/flowai/commit/82d5968912b58e210d96184646ba5a102fe794ec))
* **af-setup-code-style:** add Deno and strict TS setup skills ([e899178](https://github.com/korchasa/flowai/commit/e899178a2fd2d265c28cd7d639f9340fbf5f3d6e))
* **af-skill-ai-skel-ts:** add AI agent scaffold skill ([bc8ac83](https://github.com/korchasa/flowai/commit/bc8ac83faf5593a5d32c2a2f77d2b0beced4f962))
* **af-skill-configure-deno-commands:** add skill for standardizing deno dev commands ([41962cd](https://github.com/korchasa/flowai/commit/41962cd3c777636a839b4626fbf4497fc5c81d71))
* **af-skill-configure-strict-typescript:** add strict TypeScript configuration skill ([dd0f449](https://github.com/korchasa/flowai/commit/dd0f44910c4e4fb3275b521c9b656822a80f275f))
* **agents:** add flow-console-expert subagent ([36ea657](https://github.com/korchasa/flowai/commit/36ea657e5821c63f0d62f13115f0e29a2361b144))
* **agents:** add general-purpose executor agent ([e79843c](https://github.com/korchasa/flowai/commit/e79843cddc537cae605717ea15ed70e475b19d7f))
* **agents:** specify default models for prompt-engineer and skill-executor ([3a24d18](https://github.com/korchasa/flowai/commit/3a24d18aab7099de6def063f148291e66a4e72cf))
* **automation:** add automation pack with SDLC pipeline, role-specific subagents, and benchmarks ([9ad0482](https://github.com/korchasa/flowai/commit/9ad048212608863b5e3a06d96b9c994c33ba8610))
* **bench:** add pack-level AGENTS.md rules benchmarks and relocate templates ([eeb599d](https://github.com/korchasa/flowai/commit/eeb599d1e550da4dc8112be4dff940573775b9fc))
* **bench:** implement secure dockerized execution for benchmarks ([#4](https://github.com/korchasa/flowai/issues/4)) ([ce1d4c1](https://github.com/korchasa/flowai/commit/ce1d4c15745c4f2ac6ec103724016fe6bef1a35a))
* **benchmarks:** add 25 new benchmark scenarios for framework skills ([8673a36](https://github.com/korchasa/flowai/commit/8673a36cbc79ac080714d5f0bb59b4c498d1e6ee))
* **benchmarks:** add benchmark system for subagents ([8b738c5](https://github.com/korchasa/flowai/commit/8b738c574f72c9292d42605d9546a271f3e6f007))
* **benchmarks:** add multi-IDE support via adapter pattern ([#6](https://github.com/korchasa/flowai/issues/6)) ([97b19b8](https://github.com/korchasa/flowai/commit/97b19b88064f4fb943fa42e07c1fcf19aaa03537))
* **benchmarks:** add pack-scoped sandbox isolation and cross-pack reference validation ([2577303](https://github.com/korchasa/flowai/commit/25773036c196d1db43c8f699a1ba5390579f0cba))
* **benchmarks:** generate AGENTS.md from templates, add CLAUDE.md symlinks ([e86502b](https://github.com/korchasa/flowai/commit/e86502bb93c0b5cca4013c4db1d8a69b4ecc0012))
* **benchmarks:** migrate to stream-json, add NO_COLOR support, skip logic ([24338aa](https://github.com/korchasa/flowai/commit/24338aa1eb98a96aace698aa1a43bf3c7c30597e))
* **benchmarks:** switch judge to Claude CLI, add parallel execution and explicit trace IDs ([f75c2f1](https://github.com/korchasa/flowai/commit/f75c2f187fe4c888c2f513099d4f6999712b1357))
* **catalog:** add flow-commit agent for automated commit workflow ([e597da2](https://github.com/korchasa/flowai/commit/e597da2bf6dca338113394e6950c955edfd70f0b))
* **catalog:** add flow-convert-cursor-to-claude skill ([65bd29a](https://github.com/korchasa/flowai/commit/65bd29a60325e85d501a118e7c040c0ed7050f3f))
* **catalog:** add flow-execute and flow-plan agents ([24ad2ba](https://github.com/korchasa/flowai/commit/24ad2ba5e3bfdc95476095b553051b9a08af21cc))
* **catalog:** add flow-skill-deep-research skill and deep-research-worker agent ([43624a6](https://github.com/korchasa/flowai/commit/43624a61dddd0030760b91c2d6c780579a6e4387))
* **catalog:** disable model invocation for engineer and setup skills ([b4670b2](https://github.com/korchasa/flowai/commit/b4670b207af6ff6723dd888096669208c8bfdd08))
* **checks:** add naming prefix validator (NP-1: all primitives must use flowai- prefix) ([d326727](https://github.com/korchasa/flowai/commit/d326727e3aff2beddb7f6d21e546b7b10e136b06))
* **cli:** --version checks for updates and shows update command ([dc0db22](https://github.com/korchasa/flowai/commit/dc0db22023ae52c56cf0fa1d3fde5e1e256bedaa))
* **cli,framework:** add CLI update step to flow-update skill and version hint in IDE guard ([3529b98](https://github.com/korchasa/flowai/commit/3529b98f978c0e2c3a0f1f3c47a5ff38da81d850))
* **cli,update:** complete sync output for all primitive actions + frontmatter validation ([7dbcb5b](https://github.com/korchasa/flowai/commit/7dbcb5be1b5169da50e7e17be93f2a42aa1ca97d))
* **cli:** add --local sync mode; stop tracking .claude/ in git ([705c0d0](https://github.com/korchasa/flowai/commit/705c0d022b94aef2a1389ac9b7b7b29a1e089b77))
* **cli:** add `flowai loop` command for non-interactive Claude Code execution ([913a731](https://github.com/korchasa/flowai/commit/913a7317fb07d04fccbfa3bebb9b5230773e564e))
* **cli:** add `flowai update` self-update subcommand ([0e53a89](https://github.com/korchasa/flowai/commit/0e53a89ad149476f74c0a1c9cb4c42b5de6c48f7))
* **cli:** add migrate subcommand for one-way IDE primitives migration ([219b24a](https://github.com/korchasa/flowai/commit/219b24ad3843dbd016046474b44bb9c50cccdd94))
* **cli:** add non-interactive config generation for -y flag ([d8bffa7](https://github.com/korchasa/flowai/commit/d8bffa73ac469110723dd7ae81bbc4b8630e27ba))
* **cli:** add OpenAI Codex IDE as a first-class target ([6df3b8d](https://github.com/korchasa/flowai/commit/6df3b8d50c248d394fd75836ae5d60e02424a0b0))
* **cli:** add source override for installing from git branch or local path ([ad80930](https://github.com/korchasa/flowai/commit/ad80930ca92218b7d970cae2b7d5a82e8e632564))
* **cli:** decouple AGENTS.md templates from flowai-init scaffolds ([905ca97](https://github.com/korchasa/flowai/commit/905ca97508cea7e93de5cf748fe32e318e5eb297))
* **cli:** delete excluded framework resources during sync ([72ba321](https://github.com/korchasa/flowai/commit/72ba321260c50d14ff17de13437765704a63514e))
* **cli:** implement cross-IDE user resource sync (FR-10.8, FR-10.9) ([a34059f](https://github.com/korchasa/flowai/commit/a34059f2475d2c1e92f461cbafcd0311a1ead0f6))
* **cli:** interactive update prompt with deno.lock pinning fix ([1040dea](https://github.com/korchasa/flowai/commit/1040deaac22bea796a30297902c6bc0372e75c62))
* **cli:** sync core assets to IDE config dirs ([06a8aba](https://github.com/korchasa/flowai/commit/06a8abac0b2b748ae3018c6f0d45552a7bc9d944))
* command to build CLAUDE.md file using .cursor/rules ([8a82ab1](https://github.com/korchasa/flowai/commit/8a82ab16ce2e3e02d51f618c2d78c851a9823c56))
* **commands:** add analysis and gap filling step to execution workflow ([887b344](https://github.com/korchasa/flowai/commit/887b34445bf03c6e02df566b97769d41ee681eba))
* **commands:** add docs-check command ([79ab673](https://github.com/korchasa/flowai/commit/79ab673123661979e6f9ac1dd23d133668c8f861))
* **commands:** add error analysis workflow ([3367e92](https://github.com/korchasa/flowai/commit/3367e9230dcef65473c32aa3d912db327d6d5407))
* **commands:** add maintenance command ([f24db45](https://github.com/korchasa/flowai/commit/f24db456efe3d8e291ca64b1548514bb97efbca4))
* **commands:** add task-build-claude-md command with implementation script ([4a48cfd](https://github.com/korchasa/flowai/commit/4a48cfd05d4c9e33bbc495e8de62fe9dd9a6a4b1))
* **commands:** automate commit workflow with atomic grouping ([1033c25](https://github.com/korchasa/flowai/commit/1033c25576efc4894942dab6a0b4823cecc04b8a))
* **commands:** enhance init command workflow ([6a4f8c7](https://github.com/korchasa/flowai/commit/6a4f8c7bb66fd199d4bf1e37ace56796bbc0611e))
* **commands:** implement GODS framework and chat-first reasoning in planning ([90aeb21](https://github.com/korchasa/flowai/commit/90aeb213364c631c0b5f2672496997de37e39e92))
* **commands:** reorganize tasks and add agent rules ([88faf75](https://github.com/korchasa/flowai/commit/88faf75ef04fbc271e5c179e204375fb61952417))
* **configure-deno-commands:** require parallel buffered check execution ([5ab5860](https://github.com/korchasa/flowai/commit/5ab5860d8882abf3a14316ee70efee1350a6aaad))
* **core:** add flowai-reflect-by-history skill ([93d649a](https://github.com/korchasa/flowai/commit/93d649a266fa1cafc616102ad8ea455316c915c0))
* **core:** add parallel execution to deno task check and review/commit skills ([e715832](https://github.com/korchasa/flowai/commit/e715832d15bae08df09db261deef34a72d0e9b4a))
* **core:** integrate AskQuestion and SwitchMode tools for interactive clarification ([babd1fe](https://github.com/korchasa/flowai/commit/babd1feab62a47e706a073d6a34ef5e41372ae7e))
* **cursor:** add initial task docs, rule guidelines, and design docs; update README and .gitignore ([03857ee](https://github.com/korchasa/flowai/commit/03857ee3ee04cf567a9c8f62a15ae35d7e51eac9))
* **deno-cli:** add skill for managing Deno capabilities via CLI ([d3b627f](https://github.com/korchasa/flowai/commit/d3b627f496292ea8977b5f2d3298415c7d5b2c59))
* **deno-deploy:** add local debugging protocol and unstable APIs guide ([2e6cee9](https://github.com/korchasa/flowai/commit/2e6cee9be7c851b0f1131b2da3072e4a34c61e5e))
* **deno-deploy:** add skill for managing Deno Deploy cloud services ([e5d4b10](https://github.com/korchasa/flowai/commit/e5d4b1097ed25e2fbdaed8513dbc30758a074fac))
* **devcontainer:** add Claude Code auth forwarding from macOS Keychain ([99d3fa7](https://github.com/korchasa/flowai/commit/99d3fa771b609fe624ff54c89a8f66b3ee0236e4))
* **devcontainer:** add gh CLI auth and git credential helper to setup-container.sh ([3bd9387](https://github.com/korchasa/flowai/commit/3bd93879597115155278473158b555388ecf9378))
* enforce IDE-agnostic language and update skills ([90fb207](https://github.com/korchasa/flowai/commit/90fb207000082335d74d9e837cdf85d3d96defc7))
* **engineer-rule:** update Claude Code rule semantics based on experimental verification ([44986cf](https://github.com/korchasa/flowai/commit/44986cf377f7f86dee11959391c01c2327a2d0ea))
* **engineer:** add OpenCode IDE support to all engineer skills and docs ([1e50994](https://github.com/korchasa/flowai/commit/1e50994637e4c8beb7f37e20bda38798390e0ba1))
* **experiments:** add sweep subsystem and claude-md-length study ([d4a4a23](https://github.com/korchasa/flowai/commit/d4a4a238f4e663d0eced725cdac081068eeea1af))
* extend frontmatter for skills and agents with model tiers ([c06eea6](https://github.com/korchasa/flowai/commit/c06eea6f6e1d83bb6bdb7a2acfe8adac5356befa))
* **flow-cli:** add self-update check against JSR registry ([8c63c5e](https://github.com/korchasa/flowai/commit/8c63c5e6bb1b10aa2a65db5e9a4f9fcd82cb202e))
* **flow-commit:** enforce consolidation-first commit grouping ([78acd15](https://github.com/korchasa/flowai/commit/78acd158961d70562c0b03fdf02145c3c6ddc022))
* **flow-init:** add 'no tables in chat' rule to AGENTS template ([e8a2d65](https://github.com/korchasa/flowai/commit/e8a2d65eaead9895502654c3cb0f492509f085f3))
* **flow-init:** add CLAUDE.md symlink step and fix evidence references (FR-19) ([cbde0d4](https://github.com/korchasa/flowai/commit/cbde0d43bedbed15abdbae22ba9e112c110dcf27))
* **flow-init:** add Deno tooling option to interview ([fbf5151](https://github.com/korchasa/flowai/commit/fbf515151e81b7d9b6d9ddd092f3b404c3d1892a))
* **flow-init:** split AGENTS.md into domain-scoped files with manifest-driven generation (FR-12) ([1a08122](https://github.com/korchasa/flowai/commit/1a0812217d6cef9722c453cbce4dc628f226c0d6))
* **flow-reflect:** add undocumented discoveries and automation opportunity analysis ([7071875](https://github.com/korchasa/flowai/commit/7071875ab0379cc917fd64cc2b9b26c631b6ba2c))
* **flow-skill-executor:** add introduce-yourself step to workflow ([3ad6d54](https://github.com/korchasa/flowai/commit/3ad6d5421294d0fb04875e1cd3b57475d89f0216))
* **flow-skill-setup-ai-ide-devcontainer:** add feature discovery step and catalog (FR-20.11) ([29fef36](https://github.com/korchasa/flowai/commit/29fef36147e8006087e72ca4a8ef8dd8f168f6e9))
* **flow-skill-setup-ai-ide-devcontainer:** complete FR-20 coverage gaps (SDS, benchmarks, multi-CLI) ([7d6e54d](https://github.com/korchasa/flowai/commit/7d6e54d4a329764fa241c6a2265b377079b1a44a))
* **flowai-plan:** improve variant selection flow and fix interactive benchmark infrastructure ([1b47450](https://github.com/korchasa/flowai/commit/1b474503a61d12d60b03baa1edefb04225056d98))
* **framework,cli:** implement pack system — flowai-* renaming, hooks/scripts, rich sync output ([5662396](https://github.com/korchasa/flowai/commit/56623963e4c7bb3c914770dadce43ba4c20383e2))
* **framework:** add clarity review criterion and TS no-nested-ternary rule ([67c78a8](https://github.com/korchasa/flowai/commit/67c78a81528df332e3ad486f4b421b80b22ce42f))
* **framework:** add explicit git diff commands to flow-update skill ([3dab615](https://github.com/korchasa/flowai/commit/3dab6157ac6f0f159c55301642fcb8964a282508))
* **framework:** add flow-update skill and CLI IDE context guard ([e4c072f](https://github.com/korchasa/flowai/commit/e4c072fd386c85bf2d3975fe0c90c19e8352cf15))
* **framework:** add interactive-teaching-materials skill ([bbbda6e](https://github.com/korchasa/flowai/commit/bbbda6e1f19a1c0e07b9310d8fe642a9da433b82))
* **framework:** add skill adaptation to flowai-update ([47fdfc6](https://github.com/korchasa/flowai/commit/47fdfc6d13ef7adfb7ee027be7aa3277ecc5f056))
* **framework:** enrich variant analysis with Risks and Trade-offs ([15fe5cd](https://github.com/korchasa/flowai/commit/15fe5cdcfb668f323044f6b52ff61a69ce4cf67a))
* **framework:** mandatory Documentation Audit with gate and report template ([7e90ff5](https://github.com/korchasa/flowai/commit/7e90ff5be963fbf9c6e80abac3295e9f64ad89e2))
* **framework:** migrate benchmarks and runner to pack structure ([4b8161b](https://github.com/korchasa/flowai/commit/4b8161bab811afb3d9105fa9738e55c978a9bc1a))
* **framework:** migrate whiteboard from single file to per-session directory ([97419e3](https://github.com/korchasa/flowai/commit/97419e3a71077db1852478a9102489ba8a8e7b2e))
* **framework:** propagate FR-<ID> traceability rule to AGENTS template ([6f44e67](https://github.com/korchasa/flowai/commit/6f44e67ec90897458bbf76bfeb8605a5e6c6e710))
* **hooks:** add flowai-session-init-docs SessionStart hook ([bb89fdd](https://github.com/korchasa/flowai/commit/bb89fdd3677472114563e149849df684a6ad443a))
* **hooks:** add framework hooks with IDE-specific config generation ([729fa34](https://github.com/korchasa/flowai/commit/729fa34ac3352ccc9054ee57a1af149cc9033f62))
* implement unified benchmark trace with dashboard and skill grouping ([5474dfb](https://github.com/korchasa/flowai/commit/5474dfbe9c23487c0dd47e48248e1b60f3e8c0b7))
* **install:** add --yes/-y flag for non-interactive execution ([af87bc2](https://github.com/korchasa/flowai/commit/af87bc2a72791b84ee2dc894773e9329beb11188))
* **install:** add global installer for per-IDE agent/skill symlinks (FR-10) ([94817b5](https://github.com/korchasa/flowai/commit/94817b5a2118a8b1eae9c2d88b2de6cef6c70ce2))
* **install:** add remote execution and shell bootstrap (FR-10.6) ([b6de621](https://github.com/korchasa/flowai/commit/b6de621cd0b5cd1cb7ffd77348b2655fc15963ee))
* integrate product vision into AGENTS.md and af-init ([#5](https://github.com/korchasa/flowai/issues/5)) ([2d786db](https://github.com/korchasa/flowai/commit/2d786db3aed034fe92afe8bcf852516f883b284a))
* introduce .dev/ SPOT directory with symlink-based multi-IDE support ([9ac2a13](https://github.com/korchasa/flowai/commit/9ac2a1318ddde135193dac725088cfab790cc880))
* **maintenance:** add deno task scripts and config ([1a14040](https://github.com/korchasa/flowai/commit/1a140403747efab3a485954007f71444b61caf82))
* **mcp:** add configuration for Cloudflare browser rendering server ([d7e202f](https://github.com/korchasa/flowai/commit/d7e202fbfc3a59eb6300790fdbc847dae06ffe3f))
* migrate framework Python scripts to Deno/TypeScript (FR-13) ([0a778c1](https://github.com/korchasa/flowai/commit/0a778c1fc7e37ce41135b52f91c9f25efbb1955e))
* **pipeline:** add compact SDLC pipeline with Design and Review agents ([f2eb799](https://github.com/korchasa/flowai/commit/f2eb799f998f82dbd7e36a6a405095b272244629))
* **pipeline:** add flowai-pipeline-sdlc — local SDLC pipeline without GitHub ([cd20ac2](https://github.com/korchasa/flowai/commit/cd20ac23242922f741994388d277d251b0d99aba))
* **planning:** add Plan Persistence rule to save plans to whiteboard.md ([e00c89f](https://github.com/korchasa/flowai/commit/e00c89fd8100c870a6ca6c4b91569b72cdedbfed))
* **reflect:** add self-criticism step to reflection skills ([c172951](https://github.com/korchasa/flowai/commit/c172951cbc1c6248b962aa146c2d60947ab89a3b))
* replace /check with iterative /check-and-fix command ([94f7627](https://github.com/korchasa/flowai/commit/94f762709f2a34571833eb455163aada3d825e5c))
* **rules:** add skill-creator guide and scripts ([f5961dc](https://github.com/korchasa/flowai/commit/f5961dcbb393643b00df2401d790eda051ced94f))
* **scripts:** auto-disable ANSI colors when running under Claude Code ([7550a00](https://github.com/korchasa/flowai/commit/7550a00d0f53b77c933c657402def55916357cd8))
* **settings:** update permissions and add additional directories for flow-review-and-commit ([5e81f60](https://github.com/korchasa/flowai/commit/5e81f60d8524b75c7cf0e5a60dbd0480c020cda5))
* **skills:** add flow-spec skill for phased feature specifications ([294a12c](https://github.com/korchasa/flowai/commit/294a12cc54e433909f773500344791e5cdabbbb9))
* **skills:** add flowai-adapt command for standalone primitive adaptation ([fc206e8](https://github.com/korchasa/flowai/commit/fc206e834aff58a066c62b455df40a89eb77b29d))
* **skills:** add instruction coherence and tooling relevance checks to flowai-maintenance ([5d66f8a](https://github.com/korchasa/flowai/commit/5d66f8ac3d0c6542de8aad66a9976546c4763c0b))
* **skills:** add pre-flight project check to flowai-review ([9820c3c](https://github.com/korchasa/flowai/commit/9820c3c29b755d16f578d0be960277ab92df2a52))
* **skills:** close FR-21.3–21.6 universal skill & script requirements ([fe11fad](https://github.com/korchasa/flowai/commit/fe11fad59d704d6b17630f6a0e8bf9646cf54426))
* **skills:** enforce FR-21.1 agentskills.io compliance with validation and fixes ([c7d1b36](https://github.com/korchasa/flowai/commit/c7d1b362aa22bc82abc4377c2afe7cb706f7c0cb))
* **skills:** enforce FR-21.2 cross-IDE script path resolution ([971f660](https://github.com/korchasa/flowai/commit/971f660d05c4b5bbebdc7c5c3dd126a55ac3d2c5))
* **skill:** update flow-skill-analyze-context to focus on total cost estimation ([fed8ba2](https://github.com/korchasa/flowai/commit/fed8ba2e59a7ca26659c6763ca8af704adc97d8b))
* **sync:** implement user commands synchronization across IDEs ([f5471a7](https://github.com/korchasa/flowai/commit/f5471a75c9192b1b1fa36838bad02e280c96d0ac))
* **traceability:** add FR-* code-to-SRS traceability with verification script ([9a45172](https://github.com/korchasa/flowai/commit/9a45172e11c132fa4a7601b27c21e6697c860176))
* **traceability:** add FR-* code-to-SRS traceability with verification script ([5a6466e](https://github.com/korchasa/flowai/commit/5a6466e2342cb9af0242a9c1a28070bc2db88cfa))
* universal agent format + flow-cli distribution ([#7](https://github.com/korchasa/flowai/issues/7)) ([45ad03e](https://github.com/korchasa/flowai/commit/45ad03e200589c2a87644ef116ff35c4482ff41f))
* update /investigate command with iterative workflow ([99ee7f0](https://github.com/korchasa/flowai/commit/99ee7f01cbf1d103c41673fa73575e92a3d70abb))
* update commands ([a629309](https://github.com/korchasa/flowai/commit/a629309ce4d7f7bdd7c4f14b1217d26dbe240456))


### Bug Fixes

* **af-init:** align documentation generation with standard schema ([513960a](https://github.com/korchasa/flowai/commit/513960a3b8a392babcdd23b171f9ec3236cca1b3))
* **bench:** add pre-spawn skill mount check and short-output warning ([f1db2c9](https://github.com/korchasa/flowai/commit/f1db2c928651c69e4f83345eb61f908c1486bebf))
* **bench:** copy framework commands/ into sandbox .{ide}/skills/ ([23e8fe3](https://github.com/korchasa/flowai/commit/23e8fe3d3ec37d7ce103f98e75e9ea5bfae807ff))
* **bench:** correct checklist items in flowai-update benchmarks ([c33f73a](https://github.com/korchasa/flowai/commit/c33f73ab400d8f3a4229b0f3aaec9aa47ec2563d))
* **benchmarks:** add interactive mode to review scenarios (P3) ([c7f96d8](https://github.com/korchasa/flowai/commit/c7f96d88621d4ab4b74eca5b95f7703abecbe151))
* **benchmarks:** fix P5 strict checklists — skill fixes and interactive mode ([021a1f4](https://github.com/korchasa/flowai/commit/021a1f49c4ddca8fbdb0df3c6e796d5f34b655ef))
* **benchmarks:** fix P6 deterministic failures in flow-commit scenarios ([5767164](https://github.com/korchasa/flowai/commit/576716442a4feb1781db1237d54c314a36bc09a9))
* **benchmarks:** handle dynamic exit_code_zero in score test ([d85da90](https://github.com/korchasa/flowai/commit/d85da90d3b165645e313db589d457015146bb5d3))
* **benchmarks:** isolate sandbox with git init to prevent agent escaping to parent repo ([27d5386](https://github.com/korchasa/flowai/commit/27d5386ca57b23fffb977e536058d69fd9165209))
* **benchmarks:** overhaul benchmark infrastructure for reliability ([057e140](https://github.com/korchasa/flowai/commit/057e1406e0b6594a3fb7fb98f2f5d78236929d15))
* **benchmarks:** pass judge evidence via file to avoid E2BIG crashes ([c495e47](https://github.com/korchasa/flowai/commit/c495e471ac20c9877cfedb83f2c716e7d31463c9))
* **benchmarks:** switch engineer-skill/subagent scenarios to .cursor/ to avoid CLI write block ([3558527](https://github.com/korchasa/flowai/commit/355852710ea2d6428aa58d7f9a80dbfaa80d6b2b))
* **benchmarks:** update paths after pack migration, remove stale fixturePath overrides ([94fcc98](https://github.com/korchasa/flowai/commit/94fcc98348b1f61b6a6bf5f54f2e330095d8114c))
* **ci:** exclude integration tests from check (API/env dependent) ([145a126](https://github.com/korchasa/flowai/commit/145a12672bbd3145b51c87308a4a832add522cf5))
* **ci:** pass --config to deno install --global in verify-install job ([0a5a6b4](https://github.com/korchasa/flowai/commit/0a5a6b41c33668c161fde8da23b712cc494ae7ab))
* **ci:** resolve non-existent tag in release notes generation ([2536259](https://github.com/korchasa/flowai/commit/2536259d8112defb6a2082ee66c318e4cdb4991a))
* **ci:** stop tracking generated flowai-hooks.json ([b069ed2](https://github.com/korchasa/flowai/commit/b069ed25bdc757fbee01be480bafa840f2c32816))
* cleanup ([7187ed0](https://github.com/korchasa/flowai/commit/7187ed045751616d317ca9d64c9b41d82ac4629a))
* **cli,framework:** clarify flowai sync subcommand in IDE context ([dd00d61](https://github.com/korchasa/flowai/commit/dd00d61f58f4b12dc0db239356d659674c92269e))
* **cli:** add explicit type annotation to cliffy action callbacks ([53c8674](https://github.com/korchasa/flowai/commit/53c86749b98ba7ca6f38f611b6abb5fd2de46db5))
* **cli:** exclude benchmarks and test files from skill distribution ([e98290d](https://github.com/korchasa/flowai/commit/e98290d779b09ce374ac966279a0fb74bfa81f55))
* **cli:** resolve TS2345 in cliffy action callbacks, add deno check to task-check ([4e98269](https://github.com/korchasa/flowai/commit/4e98269fd5b523813cee64df0af43fbe66a53701))
* **cli:** run sync integration test in temp dir to avoid side effects ([33da8f6](https://github.com/korchasa/flowai/commit/33da8f65ec0489418c8d8ef721eb0822e9a84cc7))
* **config:** remove source reference from .flowai.yaml ([c74dd95](https://github.com/korchasa/flowai/commit/c74dd9534270515cdc5054b28841f53e277ec844))
* correct deno fmt exclude config and sync flow-review whiteboard path ([3f61915](https://github.com/korchasa/flowai/commit/3f619156b6cc30288626bd1bcc8434059467e86a))
* **devcontainer:** fix OAuth auth, volume ownership, and error masking in templates ([941000a](https://github.com/korchasa/flowai/commit/941000ac960f7707777ab35313fcabe4b2b55fa0))
* **devcontainer:** switch Claude Code install to official script, expand features catalog ([4954d73](https://github.com/korchasa/flowai/commit/4954d738dbe01c0aa70e2d1ea6d14a28c002371e))
* **devtools:** correct Claude Code rule format in engineer-rule skill ([f8477bb](https://github.com/korchasa/flowai/commit/f8477bb76fa0e6fa88400c22fe086a3dc0a9f595))
* **docs:** correct spelling in plan.md instructions ([c83d897](https://github.com/korchasa/flowai/commit/c83d89718c7cf819634d0373afa5aea0b4263f45))
* **docs:** remove extraneous command from installation instructions in README ([4ab2137](https://github.com/korchasa/flowai/commit/4ab21379c4bee9fd01c629f9040faa94e33498de))
* **docs:** update AGENT.md references to AGENTS.md ([988d72e](https://github.com/korchasa/flowai/commit/988d72e5abd36a35878c7d213af3c2cf49074a0e))
* **docs:** update migration instructions in migrate-run-ts.md ([3f8c58a](https://github.com/korchasa/flowai/commit/3f8c58a58cbb2322c4831f32572a4c525b8b6752))
* **flowai-plan:** enable interactive mode in basic benchmark ([7e1357e](https://github.com/korchasa/flowai/commit/7e1357e0d498d1fab7dc354f78f0465439222f44))
* **flowai-review:** add deletion guard for entire directories ([f7bf231](https://github.com/korchasa/flowai/commit/f7bf2311595d8ae987ae0ea632386400465e6b63))
* **flowai-review:** gate stack-specific checks on manifest detection ([0605c8e](https://github.com/korchasa/flowai/commit/0605c8eaad2c14d07cbbeb471a7bf6912c648014))
* **fmt:** format benchmark file that broke CI ([224a4a7](https://github.com/korchasa/flowai/commit/224a4a71c4cc13779177d4a19c0b000cb0f676bb))
* **framework:** use system temp dir instead of _research_tmp in deep-research skill ([bb37250](https://github.com/korchasa/flowai/commit/bb372500b31dfa3b5dc1746df960285c2a0e73b8))
* **hook:** isGitCommit handles quoted strings, -c flags, and subshells ([7b5e194](https://github.com/korchasa/flowai/commit/7b5e1943c5731cecf570775e60bb83f4d8b61ad0))
* **install:** use full jsr: specifier for remote execution compatibility ([0da4a94](https://github.com/korchasa/flowai/commit/0da4a94955c6716b80b2667d7fab040df97a4838))
* **plan:** make critique step automatic instead of asking permission ([65e801b](https://github.com/korchasa/flowai/commit/65e801bd8e6543c2b6f07dc0ff8586e609557615))
* **publish:** un-exclude generated artifacts from JSR publish ([0bb79f3](https://github.com/korchasa/flowai/commit/0bb79f38d88db640d4643f596ac2ab241adf7021))
* **scripts:** use jsr: specifier in generate_agents.ts; close 10 FR-21 criteria ([7d14e0a](https://github.com/korchasa/flowai/commit/7d14e0aaf29fd4b26b7d34ab9e9ef07df9d43168))
* **security:** bump next from ^14.0.0 to ^15.5.10 in benchmark fixture ([ba4e081](https://github.com/korchasa/flowai/commit/ba4e0813868644f278182b909d4e308cb6365498))
* **skill:** make asset artifact verification unconditional in flowai-update ([b1b6817](https://github.com/korchasa/flowai/commit/b1b68177a389f223f11e5cf7c91671d65d0c0a18))
* **skills:** correct script path in analyze-context and remove --headed flag from playwright-cli ([e6a4a5c](https://github.com/korchasa/flowai/commit/e6a4a5ca95affafd344b5042904a9726108ffeb1))
* **update:** handle invalid YAML in parseFrontmatter gracefully ([e66c605](https://github.com/korchasa/flowai/commit/e66c605d111ff3131120644243d89bc266280f49))


### Continuous Integration

* **release:** merge CI jobs into single pipeline with standard-version automation ([acbfc03](https://github.com/korchasa/flowai/commit/acbfc03c4a94402b3244a66b25386884ecab6aaf))


### Build System

* add CI integrity checks and update judge model ([cf9552e](https://github.com/korchasa/flowai/commit/cf9552e454a160c5cf434eaf2bc8f549f48bd3af))
* **ci:** add custom release notes generation from conventional commits ([fac8e38](https://github.com/korchasa/flowai/commit/fac8e38ff9ea519160621ce0f0db2f0afe96afe5))
* **ci:** pin Deno to 2.7.11 to fix fmt mismatch ([0eca993](https://github.com/korchasa/flowai/commit/0eca993a707172175266d8be8a4cfbe93380145b))
* **ci:** pin Deno to 2.7.4 and revert HTML formatting ([1295040](https://github.com/korchasa/flowai/commit/1295040d67a543d8bafc0cdce43a5fdd69edd750))
* **ci:** pin Deno version to 2.7.11 ([1cee3d3](https://github.com/korchasa/flowai/commit/1cee3d3de6b7a5615b8710d04dfe43a196520b0c))
* exclude markdown files from formatting, cleanup worktrees.json ([2c2a2fe](https://github.com/korchasa/flowai/commit/2c2a2fea6466d91d720c6c4db5a4b9aa92e64918))
* pin GitHub Actions to SHA checksums ([9b06f47](https://github.com/korchasa/flowai/commit/9b06f47d34f859789d0ed5a28261cd4bc534c1a0))
* update deno.lock ([ef9543f](https://github.com/korchasa/flowai/commit/ef9543f0193e226ce62bd719764b17a716fdd605))


### Agent Changes

* add Benchmark TDD flow to project instructions ([ae12daa](https://github.com/korchasa/flowai/commit/ae12daa5de8c4d5e4a26b125fbe8a6f55841cfdb))
* add evidence links to all acceptance criteria in SRS ([d819ee4](https://github.com/korchasa/flowai/commit/d819ee4bb77ee8d1349fbb9c2427a7f9cebd107c))
* add relative paths rule to AGENTS.md and template ([605e556](https://github.com/korchasa/flowai/commit/605e556454eb40bc1073dfc23f3e724d9bd6c86e))
* **AGENTS:** update guidelines to include post-session review and evidence provision ([f3927e3](https://github.com/korchasa/flowai/commit/f3927e3ede008971910de28047e84ed65c8dd157))
* **commit-review:** separate responsibilities between review and commit, add whiteboard cleanup ([c79d0bc](https://github.com/korchasa/flowai/commit/c79d0bc2ed018ff033705b31afdca9894e2f0089))
* **core:** add dynamic doc discovery, whiteboard context, and parallel delegation benchmarks ([54656b6](https://github.com/korchasa/flowai/commit/54656b6b0042171ef90efcb764af5b778468fed6))
* fix inconsistent punctuation in project rules ([9138896](https://github.com/korchasa/flowai/commit/91388969495ec3e4531fdf6fbc28709115399050))
* **flow-commit:** add agent: commit type for AI config changes (FR-11) ([f11dcbc](https://github.com/korchasa/flowai/commit/f11dcbce601d651801ef09b6e5c231cc9b2fb5d5))
* **flow-commit:** add suggest-reflect step after commit ([00a6910](https://github.com/korchasa/flowai/commit/00a69102ef599110f29161c32ac4506c79f7ca66))
* **flow-engineer-hook:** add cross-IDE hook docs and benchmarks (FR-14, FR-15, FR-16) ([202657e](https://github.com/korchasa/flowai/commit/202657e1dbbf5e1b479d2c0eb9e643605aa08f44))
* **flow-review-and-commit:** implement composite review+commit command (FR-18) ([5e512cf](https://github.com/korchasa/flowai/commit/5e512cf23b9ed58112c68b3321692ecb3933e545))
* **flow-review:** inline workflows in composite skill, add sync check and benchmarks ([f804d83](https://github.com/korchasa/flowai/commit/f804d8304d93fd72eb0eb678eb7774ac90884fa2))
* **flow-skill-setup-ai-ide-devcontainer:** add devcontainer skill, update FR-10/FR-20 requirements ([0408c38](https://github.com/korchasa/flowai/commit/0408c38dd0e8ba2395d8cd2cd9da00c16b472c43))
* **flowai-commit:** add missing CLAUDE.md symlink in dynamic-doc-list fixture ([6271040](https://github.com/korchasa/flowai/commit/6271040a6de00d49a00d55ce9ee448dce0d8f04c))
* **flowai-reflect:** add cross-session pattern analysis ([d49b1a4](https://github.com/korchasa/flowai/commit/d49b1a40744d92f87ee5015e6117c1a5d74fdea3))
* maintenance — fix flow-* naming, improve skill instructions, add JSDoc ([c247581](https://github.com/korchasa/flowai/commit/c247581f535255858c9f096487e7d9f2f74dea60))
* replace bare @std/ specifiers with jsr: for standalone script independence ([be2839f](https://github.com/korchasa/flowai/commit/be2839f91cad7d3885a1a225e30d5ced36f09c98))
* replace flow-qa with flow-review combining QA and code review roles ([4149a7b](https://github.com/korchasa/flowai/commit/4149a7b8a2240362c1205e86cd16fc10c3e148b5))
* resolve IDE support scope to 3 IDEs (FR-17) ([5355740](https://github.com/korchasa/flowai/commit/5355740b4615d0e8da9ccaa13a6d6212a962ce7e))
* use portable <this-skill-dir> placeholder for bundled script paths ([07b005d](https://github.com/korchasa/flowai/commit/07b005d203a9764101131d41e99d502eb0bd0f67))


### Styles

* **agents:** normalize markdown formatting in agent definitions ([b1bc8d1](https://github.com/korchasa/flowai/commit/b1bc8d1ece5b9a489ed20b1f0866063e8e31c720))
* apply deno fmt formatting ([d6753be](https://github.com/korchasa/flowai/commit/d6753bec8f2bfe689bc054e8dbd4dc41e2967a14))
* **benchmarks:** apply deno fmt formatting ([5e4d78d](https://github.com/korchasa/flowai/commit/5e4d78ddfb317936c46d11f70a98842b1d05406c))
* **benchmarks:** fix quote consistency in consolidate scenario ([3b8d006](https://github.com/korchasa/flowai/commit/3b8d006f800ecf9a387451aca5d134dd780589f0))
* **cli:** fix formatting after merge conflict resolution ([ed79a16](https://github.com/korchasa/flowai/commit/ed79a16e90b596b4893e81165ebc2d5d5f91877b))
* **cursor:** add dependency injection rules for TypeScript classes ([e388495](https://github.com/korchasa/flowai/commit/e38849505fd91190b351563d48cc247882500d64))
* **cursor:** unify headings and formatting in rules and commands ([f6eedc5](https://github.com/korchasa/flowai/commit/f6eedc5be477f69ecc409f9fc061ffb3d2189c01))
* fix trailing whitespace in deno-cli skill ([b1ba46c](https://github.com/korchasa/flowai/commit/b1ba46c6ceff064af92e8bd01fa59266bc1b07bf))
* format benchmark code ([0136679](https://github.com/korchasa/flowai/commit/0136679876e3bc161e21ebafb9fb25685f578faa))
* format cursor skills and agents documentation ([8dc8693](https://github.com/korchasa/flowai/commit/8dc869338c0b2c0dcbea1620028d1d14db63b3d4))
* reformat HTML assets for current Deno fmt rules ([d70d0e4](https://github.com/korchasa/flowai/commit/d70d0e4e422408f24a4391afcc26bdad81e5a17c))
* reformat HTML assets for Deno 2.7.11 fmt rules ([58aec09](https://github.com/korchasa/flowai/commit/58aec0920bbf386f6f381c04df3446a0ac54de7e))
* remove backticks from todo_write in SKILL.md files ([4e62f0d](https://github.com/korchasa/flowai/commit/4e62f0d908ecdfce3857640d4209755400ebe4cb))
* remove emojis from benchmark writing skill ([f72e456](https://github.com/korchasa/flowai/commit/f72e4563ac51d753f85fdf0fc6228a0e8ac90404))
* sync .claude/ from framework and apply formatting fixes ([bec1efb](https://github.com/korchasa/flowai/commit/bec1efbcde39f19cbb59549447fc19b5268d7cc9))


### Documentation

* add benchmark test-fitting and static mocks rules, clarify cross-pack ref checker ([cb965fa](https://github.com/korchasa/flowai/commit/cb965fa2333152d6df1f28dc293678d28b7bf83e))
* add CODE STYLE RULES for Go (Golang) ([e2f806d](https://github.com/korchasa/flowai/commit/e2f806df97fa9aa3c2992deec578b68d4cae44db))
* add code-style-typescript-deno.mdc with TS strict rules and Deno import guidance ([950352c](https://github.com/korchasa/flowai/commit/950352cdb1bf8b5c19a97f2177d1c56983695047))
* add deno-cli and deno-deploy to skill coverage matrix ([acd09fb](https://github.com/korchasa/flowai/commit/acd09fb1badc6734e412a7f56b7f45ecd1b5919b))
* add descriptions to command files for clarity and guidance ([89beca2](https://github.com/korchasa/flowai/commit/89beca27671472bfdbc3fe5a05e50cb22e89eec6))
* add flow-review-and-commit command and FR-18/FR-19 requirements ([60fb47b](https://github.com/korchasa/flowai/commit/60fb47bbf0531af7810516ad1c982f438abd340e))
* add guidelines for writing Product Requirements Documents (PRD) ([3548cf0](https://github.com/korchasa/flowai/commit/3548cf0858d667c6e07bf95c70ec5e3e7750c4d4))
* add IDE comparison and research documents ([dfa1821](https://github.com/korchasa/flowai/commit/dfa18214d9f8843e3e09f5141928d50e09445da8))
* add JSDoc to benchmark lib, rewrite scripts/AGENTS.md, clean up duplicates ([baf950e](https://github.com/korchasa/flowai/commit/baf950ee9546d07e45c4238146fa1cdb2d3c7411))
* add local check requirement for CI/CD edits ([49e3aa2](https://github.com/korchasa/flowai/commit/49e3aa27a7050876fba20efb512b99b976b59452))
* add logic-focused testing rule to AGENTS.md and template ([a7c8c16](https://github.com/korchasa/flowai/commit/a7c8c1657bedc7445a2ba1a150d736a60bb05902))
* add maintenance report to whiteboard ([7b0473d](https://github.com/korchasa/flowai/commit/7b0473dde820fb3f55982ead3f000d86ab185b35))
* add PoC rules and update task-answer command ([66faf13](https://github.com/korchasa/flowai/commit/66faf13e683d99fe9c17352076f7961285957162))
* add Product Vision Document creation command and guidelines ([3bb9386](https://github.com/korchasa/flowai/commit/3bb93865188bc512be250b00f3d11d810486ff3c))
* add Reference-First planning rule to AGENTS.md ([4172a53](https://github.com/korchasa/flowai/commit/4172a5392b97b29836e93890ea2a38c1d91671e8))
* add task planning and Q&A session guidelines ([e8f8c61](https://github.com/korchasa/flowai/commit/e8f8c612b1a96a8f1db88616fac2777696965807))
* add task-create-rule.md for Cursor IDE rule development ([3d02338](https://github.com/korchasa/flowai/commit/3d02338019a8f580f03b120b5796647c913d8a35))
* add task-write-skill.md for IDE Skill file creation ([8c7229a](https://github.com/korchasa/flowai/commit/8c7229a4a84c7a7a78fac7b0a72d4204205b48cb))
* **af-do:** clarify skill overview description ([4ec5488](https://github.com/korchasa/flowai/commit/4ec5488cc5c08d0aff1d1e6ce7890ed42beac30e))
* **AGENTS.md:** add TypeScript LSP plugin caveat for export ordering ([6551b41](https://github.com/korchasa/flowai/commit/6551b41af375670bc5dd35427b875035756d0c6b))
* **agents:** clarify TDD RED step scope ([df881c4](https://github.com/korchasa/flowai/commit/df881c4bd82fcd6140c84c87719f7ba8a19321fb))
* **agents:** reformulate session-start doc reading rule ([5b21688](https://github.com/korchasa/flowai/commit/5b21688e38296628b8b40d279d1c5b0bbf5ac54d))
* **agents:** update whiteboard references to per-session whiteboards directory ([d39e48c](https://github.com/korchasa/flowai/commit/d39e48c1f81bb8a862e8a907f9816839faaf450e))
* allow Russian in whiteboard.md ([8bde511](https://github.com/korchasa/flowai/commit/8bde511d10728ff15b72e150a59976ee2bfefc15))
* **bench:** enhance README with Docker isolation details and improved benchmark execution instructions ([be05f93](https://github.com/korchasa/flowai/commit/be05f937e77aa9a5e9983c68561d357e3b76b848))
* capture priming lessons from flowai-maintenance output-contract rework ([900dc84](https://github.com/korchasa/flowai/commit/900dc84fc6b5e85faf04481c9ccb5b5f60d53dd5))
* clarify documentation language requirements in RULE.md ([11520d5](https://github.com/korchasa/flowai/commit/11520d57412fe4ab5522a94605940aea7bbd05a7))
* clarify GIT_PAGER usage in task-commit.md ([f260fbf](https://github.com/korchasa/flowai/commit/f260fbfa73dd8c2bcbc01c065b6560feadcb3948))
* clean whiteboard — only remaining TODO items ([a97a033](https://github.com/korchasa/flowai/commit/a97a033c53867bb383a674ea683086280339a226))
* cleanup docs and tighten commit workflow guidelines ([33e1305](https://github.com/korchasa/flowai/commit/33e13057b104524068b44bd14a962daae87cb9ea))
* clear whiteboard after session ([cfd1531](https://github.com/korchasa/flowai/commit/cfd153154a3f6887f3c33f5a92e448e372423dae))
* **commands:** clarify commit and planning workflows ([7c1b725](https://github.com/korchasa/flowai/commit/7c1b725e86e111ab1fe582c7db2c3aa27bb2eb61))
* **commands:** sync task plan and do checklist ([2a5ff04](https://github.com/korchasa/flowai/commit/2a5ff04f215ff095507b76701e5a892df8a766c4))
* **cursor-desktop-guide:** add readonly field to subagent frontmatter schema ([8236012](https://github.com/korchasa/flowai/commit/8236012de0c2e81670710a3aae28445eea41e9cd))
* **cursor:** add task workflow docs and code style guidelines; remove legacy rules file ([217a4b1](https://github.com/korchasa/flowai/commit/217a4b1029da30eb92da10c5ce54254698d33ae2))
* delete CLAUDE.md ([0f4af28](https://github.com/korchasa/flowai/commit/0f4af283041a32cdbd7d96837a8f8256b22b13a8))
* enhance ides-difference documentation with dedicated AI ignore files and migration options for Claude Code ([3bf995e](https://github.com/korchasa/flowai/commit/3bf995e107c1e94ad97e00a1dd0a120d0634fb09))
* enhance README and AGENTS.md with developer workflow and agent reference ([b8b2333](https://github.com/korchasa/flowai/commit/b8b23338c44223623a1e4ad8ba43af5fbaf3a448))
* enhance README with comprehensive component lists and fixes ([231f8dc](https://github.com/korchasa/flowai/commit/231f8dcad37590d3ac52a86818e05de7dcd2f85b))
* enhance task planning guidelines in task-plan-with-qa.md ([2e01804](https://github.com/korchasa/flowai/commit/2e01804ae23c5f85c1764b35abecdd66875098da))
* enhance task-execute.md for improved clarity and consistency ([c5ef2ab](https://github.com/korchasa/flowai/commit/c5ef2ab06e207c05d49a15593e5d053c75159f72))
* expand documentation philosophy in README and update SRS ([1fbd6f9](https://github.com/korchasa/flowai/commit/1fbd6f994d705127bcb12d5ef42f33422ddb376b))
* expand GIT_PAGER examples in RULE.md ([e0ce7f5](https://github.com/korchasa/flowai/commit/e0ce7f5c98d439bccd650700f37652eb3e2de6c1))
* expand IDE hooks comparison and add contributor dev setup to README ([6794600](https://github.com/korchasa/flowai/commit/67946003e46c2af679417c2b2d87d06b20c87448))
* **framework:** add automation pack to AGENTS.md packs list ([58ba3fe](https://github.com/korchasa/flowai/commit/58ba3fec6c95f2abde645a61926d5b9d9ea9ebc0))
* **ides-difference:** add OpenAI Codex CLI data across all comparison sections ([ad71e7b](https://github.com/korchasa/flowai/commit/ad71e7b0374b570f8a67b61871fceddd4f774f15))
* **ides:** add session/conversation history storage comparison ([1930a92](https://github.com/korchasa/flowai/commit/1930a92110e7200d214b3218f04d8fd7f5a1de2c))
* **maintenance:** fix typo in todo_write tool name ([ca64313](https://github.com/korchasa/flowai/commit/ca64313dfae1f50a09737dac18b71247b8ede4bb))
* **maintenance:** remove explicit whiteboard.md filename references ([3296c6a](https://github.com/korchasa/flowai/commit/3296c6abb56fc6b73c9c392ef321acf4e8e0cc15))
* mark af-reflect as benchmarked in SRS ([0fa6b03](https://github.com/korchasa/flowai/commit/0fa6b03ad50890107e236e599ba4bacc475e294f))
* mark FR-14/15/16 criteria as done with evidence, clean up settings.json ([a7d60f4](https://github.com/korchasa/flowai/commit/a7d60f4ca3d83e89680dea72555414b38664e9b3))
* merge RND control primitives data into ides-difference.md and remove source ([b3c4960](https://github.com/korchasa/flowai/commit/b3c49601fba9da7605845d17d3a96a1ebac0e355))
* overhaul prompt engineering guides for instant and reasoning models ([a964437](https://github.com/korchasa/flowai/commit/a96443724975ecc646754372b8b8ce6fed8d6728))
* **readme:** simplify README description to refer to Cursor rules ([9bcb414](https://github.com/korchasa/flowai/commit/9bcb4146569de680d4fdb8e0a0a86ed6460c28f1))
* refine control primitives comparison documentation ([52025d5](https://github.com/korchasa/flowai/commit/52025d5615a7c4fe7fb644ffbf38194f6c94c1b8))
* refine task planning guidelines in task-plan-with-qa.md ([cc20c10](https://github.com/korchasa/flowai/commit/cc20c10fce285e6d029d04910db02ccb8a043e81))
* refresh IDE differences with footnotes and new sections ([a3dcb29](https://github.com/korchasa/flowai/commit/a3dcb2936eb493e8c9704f5ec35f49b187db7d10))
* reinforce GIT_PAGER usage in RULE.md ([62b134d](https://github.com/korchasa/flowai/commit/62b134d53dcf0db182f3d1c145e57d48f7c7842f))
* remove duplicate build-in-ide-tools.md (data already in ides-difference.md) ([3c2b305](https://github.com/korchasa/flowai/commit/3c2b305d1fbf804f3fff5d762acc403fdcf3ba4b))
* remove interactive clarification requirement and AskQuestion tool references ([0c3acf1](https://github.com/korchasa/flowai/commit/0c3acf11bbfc9987a7a92655cc9e175435cff805))
* remove obsolete RnD documents ([10f68e2](https://github.com/korchasa/flowai/commit/10f68e238b090eede02dba3754a8e883c14d75ef))
* remove outdated task planning guidelines from task-plan-with-qa.md ([3c89134](https://github.com/korchasa/flowai/commit/3c89134477f73086425b9d7b9b17d5fbc1202783))
* remove Russian language requirement from howto-write-in-informational-style and adjust task-review guidance to drop language constraint and revise negative-aspects wording ([45495aa](https://github.com/korchasa/flowai/commit/45495aa12ca575df3d60ca818d3be7f0ad960b2a))
* rename "Steps" section to "Todo List" in all command docs ([905b24d](https://github.com/korchasa/flowai/commit/905b24d6cae20a217c10893b32f65f7b906ad2ec))
* rename FR IDs from numeric to mnemonic format across codebase ([59251b6](https://github.com/korchasa/flowai/commit/59251b6c7bdc2c45507b185aac8f1620b2cb5dab))
* rename FR IDs from numeric to mnemonic format across codebase ([3ee77c7](https://github.com/korchasa/flowai/commit/3ee77c7be386c6b3db3f00c5fa61ea166c4fbd51))
* reorganize R&D documents and add new research notes ([3caad71](https://github.com/korchasa/flowai/commit/3caad71727ddb078fa4767acf25adba0481a863f))
* **requirements:** add FR-8 af-init, update FR-3/FR-6 status ([d16a22a](https://github.com/korchasa/flowai/commit/d16a22a0dc518bc4a1f8ec0b71c7622ac33f6081))
* **requirements:** mark FR-20.1–FR-20.11 as completed with evidence ([43048b2](https://github.com/korchasa/flowai/commit/43048b2a1d45e5f8f686c51bcd8090b4469c8085))
* resolve 7 contradictions across SRS, SDS, and AGENTS.md ([02b2116](https://github.com/korchasa/flowai/commit/02b2116dcc929da8850c897d381fc64e04e64d02))
* revise task-create-command documentation for clarity and structure ([82d1653](https://github.com/korchasa/flowai/commit/82d1653349d19d991031a16ac45c113bfc96b2ee))
* rewrite README with Assisted Engineering paradigm and multi-IDE focus ([54c9fcf](https://github.com/korchasa/flowai/commit/54c9fcf595bda4875eee701e24b9f2df9c8275ef))
* **rnd:** add Claude Code CLI feature analysis ([d510616](https://github.com/korchasa/flowai/commit/d5106165d5eb4f21a57233c5dfbb2feb3948bf1e))
* **rnd:** add Cursor subagent path to Custom Agents comparison ([7c795de](https://github.com/korchasa/flowai/commit/7c795debc928e06ad0b68e72601fa34ac45f3e13))
* **rnd:** add Hyperagents paper practical conclusions with evidence ([d7b9325](https://github.com/korchasa/flowai/commit/d7b93252d96b446a04537d14bf84eed74fdd104c))
* **rnd:** add superpowers plugin analysis ([2cbe489](https://github.com/korchasa/flowai/commit/2cbe48944e286fee7553889a972de01484c10a6a))
* **rnd:** drop outdated rnd notes ([3039037](https://github.com/korchasa/flowai/commit/3039037083202fd8c7cadb547e619a5b91e101f0))
* simplify CODE STYLE RULES for TypeScript ([c21dcc7](https://github.com/korchasa/flowai/commit/c21dcc7b1f45d4d75e6e0715be7e6c09b79281b1))
* **spec:** add draft spec for skill versioning feature ([24c3100](https://github.com/korchasa/flowai/commit/24c3100666e5632038447000eae1548885164169))
* **spec:** add skill versioning specification ([7996942](https://github.com/korchasa/flowai/commit/7996942e6069bafcf89d20db4aacec7c4d6d5f06))
* standardize Key Principles bullets in README with renamed categories (Stages, Rules, Documentation, Project Maintenance, Howto) ([e5405a6](https://github.com/korchasa/flowai/commit/e5405a6a9a83891558347075eaff0e80b4675ac3))
* sync documentation with current command set and workflows ([892eb45](https://github.com/korchasa/flowai/commit/892eb45e53772b52843e9698b404ba58a8bb1d3e))
* sync documentation with new commands ([0c0d4c7](https://github.com/korchasa/flowai/commit/0c0d4c76c6907a6fd8b95afbc53c96b2eb9b620a))
* **task-build-claude-md:** add manual execution restrictions and checklist to CLAUDE.md build guidance ([22b3db2](https://github.com/korchasa/flowai/commit/22b3db283d42c178ce383ba1d56ec33a211fbd37))
* **task-plan:** improve task planning workflow ([034f6e5](https://github.com/korchasa/flowai/commit/034f6e5cb812e51a1b80f36a00b35b10ccade8f8))
* update AGENTS.md generation instructions and checklist ([6b77f2f](https://github.com/korchasa/flowai/commit/6b77f2f3d7520d40441805474a4c0d25057bf366))
* update AGENTS.md with planning rules and dev commands ([b0fff37](https://github.com/korchasa/flowai/commit/b0fff37995b485e9f935f86b89498194cedec9f9))
* update available skills and commands in README ([39d7688](https://github.com/korchasa/flowai/commit/39d7688c9920cb8d9e81cabbb2587c1edc6335cc))
* update command list and count in project documentation ([4c4991d](https://github.com/korchasa/flowai/commit/4c4991dccb4890a23fef27b98453196215b81ec6))
* update command listings and remove references to non-existent run.ts ([0208b38](https://github.com/korchasa/flowai/commit/0208b38fb6e9772231b48deb566eafa5ed019f5b))
* update command references in design and README ([ce3597c](https://github.com/korchasa/flowai/commit/ce3597cebcc02aa0009dbc50c6614f92e8ccfa59))
* update control primitives comparison for cursor rules ([e0087fb](https://github.com/korchasa/flowai/commit/e0087fb25d9871b3c4455717e150d73e122e5b1e))
* update documentation guidelines in RULE.md ([81ec4b4](https://github.com/korchasa/flowai/commit/81ec4b4f95440231dfbfd2469c3e1a896db97f71))
* update FR-8, FR-10.8, FR-15.3, FR-16.3 statuses based on implementation audit ([9a16bda](https://github.com/korchasa/flowai/commit/9a16bda55a181b16a0d6b61f9b1bdf61a28249e4))
* update guide counts in requirements and design ([ce49029](https://github.com/korchasa/flowai/commit/ce49029722eb89d85d2674ba5b6d8ae1a43826cf))
* update IDE comparison — add plugin systems, remove Codex/Antigravity ([e395cdf](https://github.com/korchasa/flowai/commit/e395cdff5857fd93e30c40a57aab67a8289719ff))
* update IDE differences with Cursor Agent CLI findings and Claude Code details ([52400e0](https://github.com/korchasa/flowai/commit/52400e0e104a4a964acb3465fc83da1d9bf03d7e))
* update ides-difference and whiteboard ([f1d7e4d](https://github.com/korchasa/flowai/commit/f1d7e4d95587cd92373338eb5f0aa0048d090624))
* update planning commands and related documentation ([b53989c](https://github.com/korchasa/flowai/commit/b53989c3411c1ac6b4b75151bee7a5ecee2d6cf9))
* update project rules and readme ([dec2feb](https://github.com/korchasa/flowai/commit/dec2feb6fa47ec05bd715304a88ec8cc791abc83))
* update README and requirements for post-0.3.2 changes ([a757823](https://github.com/korchasa/flowai/commit/a757823323d6ced644379f93382776ef0085ef4a))
* update README for monorepo structure ([0c42c67](https://github.com/korchasa/flowai/commit/0c42c67fb96a095d3e65eb9f18db46ec8a413aee))
* update README to reflect pack system, add to doc hierarchy ([a9b3978](https://github.com/korchasa/flowai/commit/a9b3978891a0d62c24bb3f8c0cae9d42268365d0))
* update RULE.md to allow user language for notes ([5f9064b](https://github.com/korchasa/flowai/commit/5f9064b0e1618e054e5ed98d98a7477d76cd785c))
* update RULE.md to enforce GIT_PAGER usage ([2a8a563](https://github.com/korchasa/flowai/commit/2a8a563315da9271a93ce113b03fd2e627672ac2))
* update SDS with traceability model and agent name corrections ([16b8307](https://github.com/korchasa/flowai/commit/16b8307b71a283013a4c89530e2218d827225e63))
* update SDS with traceability model and agent name corrections ([f80fad1](https://github.com/korchasa/flowai/commit/f80fad1455e294575fbb31ca8bcaa154977241e4))
* update SRS and SDS for af-init and dev commands configuration ([82e31fc](https://github.com/korchasa/flowai/commit/82e31fc2c8d7901bc609ad13c56378112a14a977))
* update SRS format with requirement numbering and acceptance criteria structure ([443f92a](https://github.com/korchasa/flowai/commit/443f92aa5389e5b49954f13af60852f840e561a6))
* update SRS/SDS and add product vision ([b464e81](https://github.com/korchasa/flowai/commit/b464e81f9be6e52c8aa19ee2fa50b553ac5f9917))
* update SRS/SDS for single AGENTS.md architecture ([4b4a905](https://github.com/korchasa/flowai/commit/4b4a905cbce295f92e2d47637d4f56d3b51a741b))
* update task planning guidelines in task-plan.md ([c7b7772](https://github.com/korchasa/flowai/commit/c7b7772554426e5b79d10eb5b5909ddddd636614))
* update task-answer documentation for clarity and response handling ([0f63f49](https://github.com/korchasa/flowai/commit/0f63f49555c60ca4a5872d3c85f6a90a06762b24))
* update task-check-analyze and task-generate-agents command documentation ([ed35c23](https://github.com/korchasa/flowai/commit/ed35c236fd621cadd657dc0c825dde66fa36771a))
* update task-commit.md to enforce GIT_PAGER usage ([3684c1f](https://github.com/korchasa/flowai/commit/3684c1f921edad9f99e27bdbb0a4b5c2d5f4fa34))
* update task-execute.md to clarify documentation requirements ([76a5171](https://github.com/korchasa/flowai/commit/76a51713399f7ff54aca5af5db1c3c411a8686da))
* update TS strict code style rules to emphasize pure functions and immutability ([18f5710](https://github.com/korchasa/flowai/commit/18f57108fa80f2050512a299d67a176c6e463d1a))
* update whiteboard — ai-skel-ts removed from framework ([4a87a0f](https://github.com/korchasa/flowai/commit/4a87a0ff887e7d3c444586645ede21c909ea97c8))
* update whiteboard — P4 resolved ([c90b4d1](https://github.com/korchasa/flowai/commit/c90b4d17b67e6fc0608b8c44b805e5bdd4c85156))
* update whiteboard — P5 resolved ([2fca5ca](https://github.com/korchasa/flowai/commit/2fca5caaaaac8994ffbb0559b62b0ca09183740a))
* update whiteboard — P6 partially resolved ([4746643](https://github.com/korchasa/flowai/commit/474664321ea3d43454a04d63aaeb01362afe19f4))
* update whiteboard with deep research skill redesign plan ([d08fa20](https://github.com/korchasa/flowai/commit/d08fa200edc7ccb9165085721af5042e65eb089d))
* update whiteboard with packs plan, add plugin bundles comparison, remove stale spec ([bac6946](https://github.com/korchasa/flowai/commit/bac69460256f5c785138060af351c56d461752cd))
* **versioning:** add draft spec for per-skill semantic versioning ([4f95fe7](https://github.com/korchasa/flowai/commit/4f95fe76bfb9817c09aae77d5d7d6d6b76f0f038))


### Tests

* **af-init:** add idempotency benchmark scenario ([f24edaf](https://github.com/korchasa/flowai/commit/f24edaf687c71c41261e6548725fec5661061a63))
* **bench:** add adapt-all benchmark for full primitive adaptation ([c466f6f](https://github.com/korchasa/flowai/commit/c466f6f875174c18a1fd6df760c15b9a27dd60c9))
* **bench:** add af-init benchmarks and fix runner ([fc90452](https://github.com/korchasa/flowai/commit/fc90452b388a2196e71b3866fa64081257ba6fe1))
* **benchmarks:** add auto-docs scenarios and .flowai.yaml config ([2bc7fdb](https://github.com/korchasa/flowai/commit/2bc7fdbf0e038d96e26c7307bcae459346b645d8))
* **cli:** add commands field to FlowConfig fixtures in main_test ([46c43cc](https://github.com/korchasa/flowai/commit/46c43cc5c1b2c306a85dfe15a722185187eff155))
* **flow-review-and-commit:** add suggest-reflect benchmark scenarios ([83b00a9](https://github.com/korchasa/flowai/commit/83b00a9714c013136d23ffa8d846a723686fe37b))
* migrate benchmarks and skills to single AGENTS.md ([fe3624b](https://github.com/korchasa/flowai/commit/fe3624b21c633a1f0119c9a680a36bfc0ddf640a))


### Code Refactoring

* adapt trace generator to tasks.guru style and colors ([8590369](https://github.com/korchasa/flowai/commit/85903695892c7c1e733e8411da3dd8a4626f1dd8))
* add flowai- prefix to all framework hooks and agents ([ff68b45](https://github.com/korchasa/flowai/commit/ff68b4590a817e4f8a3f5dcaa73acb5b1ec71907))
* **af-commit:** simplify atomic commit rules for logical grouping ([bee11e6](https://github.com/korchasa/flowai/commit/bee11e6a08c86747139e0702e2bd35446e33c275))
* **af-commit:** update commit rules and instructions ([410140e](https://github.com/korchasa/flowai/commit/410140e5238b96a78e89b26c70b2940c93935655))
* **af-plan:** deduplicate planning rules, reference AGENTS.md ([cc5cabd](https://github.com/korchasa/flowai/commit/cc5cabde74de02552bd696e506cd87fd9a70d011))
* **agent:** restrict flowai-skill-adapter to Bash-only tools ([c651385](https://github.com/korchasa/flowai/commit/c651385ab48d982a9fd122b9fcf183125987ce70))
* **agents:** remove explicit model declarations from agent frontmatter ([db909cc](https://github.com/korchasa/flowai/commit/db909ccfd114540f36c57d3425dcf2ac4db2cb47))
* **agents:** restructure to per-IDE subdirs with frontmatter validation ([8684dbb](https://github.com/korchasa/flowai/commit/8684dbb71f71d9d450b8540332fc8da27fd14894))
* **agents:** update flow-skill-executor ([8f15742](https://github.com/korchasa/flowai/commit/8f15742a5d591f657227b6d89794f4da83bd0ade))
* **benchmarks:** expand benchmark coverage and compress docs to reference benchmarks ([2f6cdd0](https://github.com/korchasa/flowai/commit/2f6cdd07a44bbf0947a442fae42459cd4c5e0ce4))
* **benchmarks:** improve judge evidence, fix score calculation, add safety ([4b3b547](https://github.com/korchasa/flowai/commit/4b3b5474c43a6490c27c53b102609ec8b5c7e49c))
* **benchmarks:** migrate to @bench/ import map and clean up checklist types ([824c363](https://github.com/korchasa/flowai/commit/824c3636e27cb211667db77320ad90bb19f16b37))
* **benchmarks:** require agentsTemplateVars, remove legacy agentsMarkdown ([d46ca49](https://github.com/korchasa/flowai/commit/d46ca49ebc94ef322596b4cecf5e0b31ae4f3fde))
* **benchmarks:** split trace.ts into modular architecture ([bf9eb68](https://github.com/korchasa/flowai/commit/bf9eb686ee9f043fdd1bb0c5cb8eba1f1c5eba88))
* **catalog:** remove flow-execute and flow-plan agents ([8162464](https://github.com/korchasa/flowai/commit/8162464265cb46c0ebc6b29263394c345027e10d))
* **catalog:** remove flow-skill-debug-by-playwright ([c2d338d](https://github.com/korchasa/flowai/commit/c2d338dbcc43360e7530e411aef137df21799150))
* **catalog:** update flow-do, flow-engineer-subagent, flow-execute, flow-auto skills ([a8599b5](https://github.com/korchasa/flowai/commit/a8599b5ca9a0d24216a44b767c482571a933f081))
* **catalog:** update flow-init skill and AGENTS template ([e583524](https://github.com/korchasa/flowai/commit/e583524296d121f4d822c91dd1d760b2b5829e43))
* **catalog:** update flow-maintenance and flow-reflect skills ([765eba9](https://github.com/korchasa/flowai/commit/765eba96b3cc223d6818622130c4dfb117715de9))
* **catalog:** update flow-skill guides ([7fd2976](https://github.com/korchasa/flowai/commit/7fd2976ae6dcc11adc20629ab6377923c47ccab1))
* **cli:** extract local sync into standalone deno task ([cf13de9](https://github.com/korchasa/flowai/commit/cf13de94d47a324d537ba12de7032647b6ccb82d))
* co-locate benchmarks with skills (FR-7.1) ([f704102](https://github.com/korchasa/flowai/commit/f704102bd599770b79f23926c009fec19d083f6b))
* **commands:** consolidate planning workflows and enhance GODS framework ([14a4afa](https://github.com/korchasa/flowai/commit/14a4afabaddc66226163d529d529ab208891f0b5))
* **commands:** drop task prefix from command files ([8ca231b](https://github.com/korchasa/flowai/commit/8ca231b9c35c736c3c2a6f705e497aa09b447613))
* **commands:** integrate BED-LLM algorithm details into workflow steps ([e9664e0](https://github.com/korchasa/flowai/commit/e9664e0c464896522e821b1dbd2fe6424b6fce50))
* **commands:** remove AskQuestion tool references ([730f2c4](https://github.com/korchasa/flowai/commit/730f2c4c56b7d56da062bbb2feca6a4499f9e1d9))
* **commands:** remove plan-and-execute command ([4c7b591](https://github.com/korchasa/flowai/commit/4c7b5914569bebf6e3eee4e07479af2fe83020a6))
* **commands:** remove unused command files and update documentation ([7285577](https://github.com/korchasa/flowai/commit/72855774b208b163700dc83e0a81c6924aec4fc2))
* **commands:** rename alpha-task-build-claude-md to task-build-agents-md ([3407e1a](https://github.com/korchasa/flowai/commit/3407e1a8ecb41a38c8c368ed113f5d2732855284))
* **commands:** rename validation checklist to verification ([8e55e48](https://github.com/korchasa/flowai/commit/8e55e4872fd53fec8d7f5bbeec8e7ebe48f1d182))
* **commands:** reorganize investigation and analysis workflows ([7238aab](https://github.com/korchasa/flowai/commit/7238aab0f07ed6db9e50ed4225ffe128746da229))
* **core:** remove flowai-executor agent ([7b133a3](https://github.com/korchasa/flowai/commit/7b133a3ae7366885648a74589f6a91e603a5398a))
* **cursor:** convert GODS rule to how-to guide ([673c88d](https://github.com/korchasa/flowai/commit/673c88d3698c24a5c1574ee8f89846ca53fda824))
* **devcontainer-skill:** replace Keychain auth-forwarding with fully manual auth policy ([0ba0f89](https://github.com/korchasa/flowai/commit/0ba0f89ce97bb4b447e2daf5403e824082799483))
* **devcontainer:** align project config with new Auth Policy and SKILL.md rules ([e670d62](https://github.com/korchasa/flowai/commit/e670d6253126498a82af3d3a66de98c497da0a3f))
* **docs:** remove standalone vision.md, consolidate into AGENTS.md ([c1e2dfc](https://github.com/korchasa/flowai/commit/c1e2dfcaa4fa1124cbf8f99ce26e57a57fff661f))
* extract experiments subsystem to flowai-experiments repo ([b3b20e9](https://github.com/korchasa/flowai/commit/b3b20e9ec43dbf7c83a5d51bd1c9f83dfdd436e7))
* **extract-claude-code-prompt:** support JS bundles and add helper scripts ([398bbe6](https://github.com/korchasa/flowai/commit/398bbe62c618c8b82d65ab1e91633e22a56a98ea))
* **flow-init:** make TDD commands in AGENTS.template generic ([8e9ab34](https://github.com/korchasa/flowai/commit/8e9ab34e089b002acb79faed1c3e99c7b2b8c004))
* **flow-init:** merge analyze/inventory/verify into single script output ([f77ea17](https://github.com/korchasa/flowai/commit/f77ea1723bbc53c8f6700d57210511cef3decda2))
* **flow-init:** replace manifest-driven generation with agent-native approach ([f7f6a07](https://github.com/korchasa/flowai/commit/f7f6a079305407a4eaf618ed6140b3ab897ed4e3))
* **flowai-maintenance:** deliver findings inline instead of saving to task file ([c4e0a8a](https://github.com/korchasa/flowai/commit/c4e0a8ab4ddc3070d0199e8c861eb44506054b07))
* **framework:** merge three AGENTS.md templates into one ([598cf82](https://github.com/korchasa/flowai/commit/598cf8203871ae1b85de78a2d903d6aca90121bf))
* **framework:** remove adapted frontmatter field ([a68fd1b](https://github.com/korchasa/flowai/commit/a68fd1bde4b839d33a70663e809f1f0bafcf9d25))
* **framework:** remove flow-skill-ai-skel-ts (moved to ai-skel-ts library) ([fa261d5](https://github.com/korchasa/flowai/commit/fa261d5bb3d233e980da0787454e129e2124b4e1))
* **framework:** split commands from skills into sibling dirs ([9da6089](https://github.com/korchasa/flowai/commit/9da608954a2a7e6a6fdf50dd4268bebbd71b0636))
* **install:** remove shell bootstrap and fix process hang on exit ([8cad430](https://github.com/korchasa/flowai/commit/8cad430f7d8a999c6874f6db0a15a95bd7193288))
* merge flow-cli submodule into monorepo ([eb6d983](https://github.com/korchasa/flowai/commit/eb6d9836023e7e10b837136fa202726e4a34bbe1))
* **pipeline:** add flowai- prefix to all pipeline pack primitives ([84ee35f](https://github.com/korchasa/flowai/commit/84ee35f085855be5973391558ed45777e51d3507))
* **pipeline:** rename .flow/ to .flowai/ and move engineer-pipeline skill ([40fb00f](https://github.com/korchasa/flowai/commit/40fb00fcd2e3cd46bcd11545d4acf333b77d9eb4))
* **pipeline:** rename automation→pipeline pack, inline PM into orchestrator, fix test-fitting in benchmarks ([f30fd9a](https://github.com/korchasa/flowai/commit/f30fd9a1f44fec9ffac3d1f6c9bdab4860e606ff))
* **project:** reorganize file structure into .cursor/ directories ([8b46177](https://github.com/korchasa/flowai/commit/8b46177de97a71f3a7690b2b1174a53837993a24))
* reclassify skill types — engineer→skill, setup→setup-agent ([ff1b347](https://github.com/korchasa/flowai/commit/ff1b347c79f9e6fef07df744478cd2687b034cd5))
* remove flowai-session-init-docs hook and sessionDocs config ([ad526bd](https://github.com/korchasa/flowai/commit/ad526bdececba156230eab2249f4984fc6e481ab))
* remove flowai-session-init-docs hook and sessionDocs config ([0e01977](https://github.com/korchasa/flowai/commit/0e0197786becaa6b84dda0a76b092b0aad8bff72))
* remove lint-on-write and test-before-commit from framework hooks ([487f4dc](https://github.com/korchasa/flowai/commit/487f4dc813066f48fe9e05c45007444bd8a1a279))
* remove lint-on-write and test-before-commit from framework hooks ([2ebe66e](https://github.com/korchasa/flowai/commit/2ebe66e3ce592e21276c1835dda95b1cf789e2d7))
* remove pipeline pack and all references ([1b2004a](https://github.com/korchasa/flowai/commit/1b2004a0bd9cc83a3f381ebcfc64f67d815eeeea))
* remove settings.json to simplify configuration ([f73499b](https://github.com/korchasa/flowai/commit/f73499b0aa7488bf1984f847cdb8d690467a94d0))
* rename af-* prefix to flow-* ([da1e32b](https://github.com/korchasa/flowai/commit/da1e32b2ab7e84a6fba9e470fc5071e9f14058dd))
* rename agents to flow-* convention and update references ([91023e2](https://github.com/korchasa/flowai/commit/91023e2799d3619061e95fd2069fb810c255eb21))
* rename AssistFlow to flowai across the project ([a4ec268](https://github.com/korchasa/flowai/commit/a4ec26892799004667c246b0bf6377a6999ce091))
* rename catalog/ to framework/ ([f6ab187](https://github.com/korchasa/flowai/commit/f6ab1876a070aa6391acaf3433cdf878a2970963))
* rename create-deno-scripts command to create-scripts ([649ccd4](https://github.com/korchasa/flowai/commit/649ccd4f089aa1909cdf5b780a85aa6a5f0e7da5))
* rename Deno skills to follow flow-skill-* convention ([01d8ca8](https://github.com/korchasa/flowai/commit/01d8ca8161ec64998b3a9e517ef309ec078cb0d9))
* rename flow-cli → flowai ([218bdc5](https://github.com/korchasa/flowai/commit/218bdc5f2c21a50b9ea0579a8f7acc622348e1d6))
* rename test files to Deno _test.ts convention ([8cc402f](https://github.com/korchasa/flowai/commit/8cc402f3b73b8f0e0bb1d8e335b03df3e97f2af0))
* rename whiteboards to tasks, flowai-spec to flowai-epic ([64f8f8f](https://github.com/korchasa/flowai/commit/64f8f8f94170f8bbfde2c6740a5577da83d5929a))
* replace flow-skill-configure-strict-typescript with setup-code-style ([7938015](https://github.com/korchasa/flowai/commit/7938015af66ee825781f95bf21dd998f3a1a30f9))
* replace session-start doc reading with per-skill lazy SRS/SDS instructions ([edd64d3](https://github.com/korchasa/flowai/commit/edd64d344f87085626d668db6c9ebefadbfda78f))
* **rules:** migrate .mdc files to directory-based RULE.md structure ([be73683](https://github.com/korchasa/flowai/commit/be73683abbd9aa3a44fab4d251ae35b7d1c4d261))
* **rules:** remove iOS-specific requirements from main-example rule ([b901ab4](https://github.com/korchasa/flowai/commit/b901ab45d0d2137738f88c36a276ca1b3fbcaabf))
* **scripts/benchmarks:** remove three-template runner branches ([0f5f754](https://github.com/korchasa/flowai/commit/0f5f7541864000390a06ddc9ef36059c229ae2c4))
* simplify .gitignore by consolidating .claude entries ([a593022](https://github.com/korchasa/flowai/commit/a5930228b147d88ba02f6426cf88259230d50911))
* **skill:** make extract-claude-code-prompt binary-only and external ([b1cc937](https://github.com/korchasa/flowai/commit/b1cc93715498b09f1eb7ae55a5552f3ee72cc871))
* **skills:** generalize task management tool description ([1754223](https://github.com/korchasa/flowai/commit/17542235b7639056f451f667d6644129b765f9be))
* **skills:** make flowai-init/flowai-update stack-agnostic for command configuration ([abdea22](https://github.com/korchasa/flowai/commit/abdea229adf4b188d566737befc69a3276271ae4))
* **skills:** remove flow-do and flow-execute, superseded by AGENTS.md rules ([c8fde03](https://github.com/korchasa/flowai/commit/c8fde033a67f5b1f6e01abdd5c25587e6481bfd5))
* **skills:** remove obsolete flow-auto and flow-convert-cursor-to-claude skills ([d55f608](https://github.com/korchasa/flowai/commit/d55f60894401c769e8074efb59a5e99358232de3))
* **skills:** rename flow-skill-manage-github-tickets-by-mcp → flow-skill-manage-github-tickets ([54553c3](https://github.com/korchasa/flowai/commit/54553c319dd430bcb5e992cfcf1cdbe01b56489d))
* **skills:** rename flow-skill-playwright-cli → flow-skill-browser-automation ([8e2ba57](https://github.com/korchasa/flowai/commit/8e2ba5792e3e1c5fdbb75fd63606ea8ce863b4a2))
* streamline task-create-command.md for clarity and structure ([c806078](https://github.com/korchasa/flowai/commit/c806078f49f42ffaf2d67afb95c3c2b1af53d62a))
* **task-link:** create per-item symlinks from .dev/ and framework/ into IDE dirs ([b3e7c66](https://github.com/korchasa/flowai/commit/b3e7c66981fcb860512702b422eabdf243f2e8a0))
* update do command steps for clarity and verification ([cf48c4c](https://github.com/korchasa/flowai/commit/cf48c4c3bb2edf29a62a6cc7b20e34e42ca2a914))
* update fix attempt rules to use 5-why analysis ([7ce1578](https://github.com/korchasa/flowai/commit/7ce15785f937abc39c87f6406ac4f0a1ebe36d8a))


### Chores

* add dev agents/skills, cleanup stale hook references ([4f89652](https://github.com/korchasa/flowai/commit/4f896520863809fcfbc6f80cb663fdfe6947f473))
* add session-init-docs hook config, format memory files ([2bd090c](https://github.com/korchasa/flowai/commit/2bd090cd67a1e490d949877b2504cadae0810e74))
* add worktrees configuration ([985a756](https://github.com/korchasa/flowai/commit/985a75672783c4022109a1c161d4616a7d084400))
* **benchmarks:** tune scenario timeouts, interactive mode, and params ([cfc7031](https://github.com/korchasa/flowai/commit/cfc703179b561d6ec739ad395026ce005589d98b))
* cleanup obsolete rules and update task command instructions ([6034fca](https://github.com/korchasa/flowai/commit/6034fca04ca56796ac5349f842468025e3e8649e))
* **commands:** move build CLAUDE to alpha draft ([107cdfe](https://github.com/korchasa/flowai/commit/107cdfec04029fdb868d0e6fe7652caf9e4dfbb7))
* configure sessionDocs for session-init-docs hook ([b8ef50f](https://github.com/korchasa/flowai/commit/b8ef50fa584fb462b806159db1408ddc82b354e8))
* configure sessionDocs for session-init-docs hook ([6796908](https://github.com/korchasa/flowai/commit/6796908beb3b1de9c015c1b4f50b7a9c759213d2))
* **cursor:** update commands and add Dockerfile rules ([773c1d1](https://github.com/korchasa/flowai/commit/773c1d18be321c504786a8769690dfbebaccc46b))
* **framework:** update flowai framework ([a5ab3d6](https://github.com/korchasa/flowai/commit/a5ab3d6f15859a6bb275fa0ba7429aeb42253066))
* **framework:** update flowai framework ([6f9d2c9](https://github.com/korchasa/flowai/commit/6f9d2c9de3b0dc055e6658504baad39c53f18442))
* **framework:** update flowai framework ([7421bc6](https://github.com/korchasa/flowai/commit/7421bc6950ee4ad375bfa657fe060c4b8d0a4af5))
* **framework:** update flowai framework ([7cd006f](https://github.com/korchasa/flowai/commit/7cd006f55db7b905485a2dcb0c2447aae41723f2))
* **framework:** update flowai framework to 0.4.18 ([7af3b2f](https://github.com/korchasa/flowai/commit/7af3b2f6b742da38c9be2bba8d93deed68098a03))
* gitignore pipeline runs and update flowai config ([48807b4](https://github.com/korchasa/flowai/commit/48807b443b677d1daf43ee00d25d7e766e6f19b0))
* maintenance sweep — refactor trace.ts, fix design.md, add AGENTS.md and JSDoc ([db8f09c](https://github.com/korchasa/flowai/commit/db8f09cf917098faab49bb086fabdd269eaea734))
* **release:** 0.3.0 ([c30b32d](https://github.com/korchasa/flowai/commit/c30b32d76d2bcebbe3f8334836ae05cb4f3b0033))
* **release:** 0.3.1 ([bde8398](https://github.com/korchasa/flowai/commit/bde83987a6af4f654734fde305b9073fec72d3d0))
* **release:** 0.3.2 ([6dda833](https://github.com/korchasa/flowai/commit/6dda833ef48a66724c91abdd924c10048dcd9421))
* **release:** 0.3.3 ([961e332](https://github.com/korchasa/flowai/commit/961e332c3c27c8ce047cd07ca242461aaff8ebb8))
* **release:** 0.3.4 ([c7e9ec2](https://github.com/korchasa/flowai/commit/c7e9ec2b3b9b2ba2b2f8d0d863340fc62b843254))
* **release:** 0.3.5 ([850f04f](https://github.com/korchasa/flowai/commit/850f04fedeef32f5e1d1b5f43346ef72e24fbe77))
* **release:** 0.3.6 ([d36188f](https://github.com/korchasa/flowai/commit/d36188fc214be24fec1daa9ff45b0729ab37d798))
* **release:** 0.3.7 ([781552b](https://github.com/korchasa/flowai/commit/781552b0708d7ff4a086675c3bd9a5dbc5de7852))
* **release:** 0.3.8 ([0f1e134](https://github.com/korchasa/flowai/commit/0f1e134980341562285594881c93fa286b347ae1))
* **release:** 0.3.9 ([d9f4214](https://github.com/korchasa/flowai/commit/d9f42149d46bf71678ce4031cc6c86b730c20882))
* **release:** 0.4.0 ([5874b03](https://github.com/korchasa/flowai/commit/5874b03c0987ca416caabb61dbba4ff79426e763))
* **release:** 0.4.1 ([109f7b4](https://github.com/korchasa/flowai/commit/109f7b4822f01bcc33145bdc0b7557bda7c3a43e))
* **release:** 0.4.10 ([1c93bd3](https://github.com/korchasa/flowai/commit/1c93bd3222034ef079577c4de972d5c5894293a9))
* **release:** 0.4.11 ([b2ffdfa](https://github.com/korchasa/flowai/commit/b2ffdfa6a27689b9c642faa477f6c6bc1c941421))
* **release:** 0.4.12 ([56181c2](https://github.com/korchasa/flowai/commit/56181c2a1db5863fd6b742db86165f2e2b50bf29))
* **release:** 0.4.13 ([4575b2c](https://github.com/korchasa/flowai/commit/4575b2c933fc66bfdd776d0a99fcd5dd410102b7))
* **release:** 0.4.14 ([15f62ac](https://github.com/korchasa/flowai/commit/15f62ac4b3d675a85b23c00f57cf670f81b7272a))
* **release:** 0.4.15 ([15b26da](https://github.com/korchasa/flowai/commit/15b26da719482ddd482d1652d57dfa1f902a46b2))
* **release:** 0.4.16 ([b483111](https://github.com/korchasa/flowai/commit/b483111c748d54de8bd0dbac5525e601f695df0f))
* **release:** 0.4.17 ([a0b2102](https://github.com/korchasa/flowai/commit/a0b2102d6d6c57d6783ed693ef1d28ef279c01bd))
* **release:** 0.4.18 ([bceaf83](https://github.com/korchasa/flowai/commit/bceaf834783e883786cea92cc4b260715e17dfae))
* **release:** 0.4.19 ([5405447](https://github.com/korchasa/flowai/commit/54054470d22ad46736f80e62b21b5c58e7334534))
* **release:** 0.4.2 ([5481251](https://github.com/korchasa/flowai/commit/548125117ca5e1359559eeaed70da444c8de4e4d))
* **release:** 0.4.20 ([d9aef6b](https://github.com/korchasa/flowai/commit/d9aef6b4f31fc39586592653e87d927d4f94a06d))
* **release:** 0.4.3 ([e1b6b60](https://github.com/korchasa/flowai/commit/e1b6b600323f2f06fdbcabede1c676ad476aaf9e))
* **release:** 0.4.4 ([0037be2](https://github.com/korchasa/flowai/commit/0037be2c5441214b53152ad280e40a60037008c5))
* **release:** 0.4.5 ([bd95cc6](https://github.com/korchasa/flowai/commit/bd95cc62d0c75a4cdcadb892dd5760d2f571770f))
* **release:** 0.4.6 ([fa10fe9](https://github.com/korchasa/flowai/commit/fa10fe9ce2d1c50f5039ea813d769151cde332ad))
* **release:** 0.4.7 ([cadaf24](https://github.com/korchasa/flowai/commit/cadaf249aa1574bd2c45f6054448e10087e6238f))
* **release:** 0.4.8 ([4a05557](https://github.com/korchasa/flowai/commit/4a05557a45666b0aaf4049e420a88ce0dbcf3932))
* **release:** 0.4.9 ([5b8ad48](https://github.com/korchasa/flowai/commit/5b8ad48c054d6de27f6116ecf18d7b3ab858e30e))
* **release:** 0.5.0 ([455aaa6](https://github.com/korchasa/flowai/commit/455aaa6a0e8d05ac99985dcdec1e0f07dd684f9a))
* remove .claude/ from tracking and add to .gitignore ([96ec644](https://github.com/korchasa/flowai/commit/96ec644e427cad4e9180d2ea9f53420c65f12443))
* remove .flowai/runs/ from tracking ([02aa0d2](https://github.com/korchasa/flowai/commit/02aa0d261eb9314560ee54dcdd6f235cc4f71f17))
* remove deprecated commands and rules ([d35ff91](https://github.com/korchasa/flowai/commit/d35ff9159dd3ab3a1aad1d920f31f9185330023d))
* remove deprecated settings.json and whiteboard.md files ([099dec0](https://github.com/korchasa/flowai/commit/099dec056c3e366f9a1da06cb335f3fa3b12b7b9))
* remove flowai-example and prevent re-creation ([f65bed4](https://github.com/korchasa/flowai/commit/f65bed4108857fa9fb6524de9e11014ad56b2e58))
* remove obsolete R&D tasks format documentation ([96bb277](https://github.com/korchasa/flowai/commit/96bb27799fc03f5cf2908594fc60acc257235652))
* remove write-skill command ([c099095](https://github.com/korchasa/flowai/commit/c099095c935357ec322262b508143f071f2adc90))
* **repo:** collapse legacy three-file AGENTS.md layout ([b6c75af](https://github.com/korchasa/flowai/commit/b6c75af51760e13d9e132d0466beac35c0d1f78a))
* **scripts:** add IDE environment detection utility script ([c5566c0](https://github.com/korchasa/flowai/commit/c5566c03fc9b63c876057b464dc08708d86aa759))
* sync framework skills/agents via flow-cli ([2a6db9a](https://github.com/korchasa/flowai/commit/2a6db9a070f47c0b15cdfbb7571856a393e56e7b))
* update .gitignore and add .cursorignore ([800f44a](https://github.com/korchasa/flowai/commit/800f44a1c90cba60be40b2eb276b975bc197d8d9))
* update .gitignore and enhance README with new command descriptions ([8ec97a5](https://github.com/korchasa/flowai/commit/8ec97a5e846b701f2281f0b3bf3fd1a0158f7e66))
* update .gitignore to ignore .vscode ([553c382](https://github.com/korchasa/flowai/commit/553c382ca7bccc677a06bb090e1ef063719fbde3))
* update .gitignore to ignore documents directory ([5a4ee0b](https://github.com/korchasa/flowai/commit/5a4ee0b277047079e8adbfd1568aec1a9acf0a16))
* update flow-cli submodule (PATH docs) ([70671e8](https://github.com/korchasa/flowai/commit/70671e8a28ced0714b03de75ec9b1672bb5c9cdd))
* Update project files and add README.md ([1cb69ba](https://github.com/korchasa/flowai/commit/1cb69baace274ed8c00a131309d265363257540b))
* update repo scaffolding and cleanup ([324ce4e](https://github.com/korchasa/flowai/commit/324ce4e59a416475269a60151340184a93f0d25b))
* update repo URL korchasa/flow → korchasa/flowai ([6b348ac](https://github.com/korchasa/flowai/commit/6b348acb1c1ac10603e671a1075e9cb4d5ae7c15))
* **vscode:** remove .vscode/settings.json ([5fedb82](https://github.com/korchasa/flowai/commit/5fedb82e652d8bedebe20b949679520c79d28e48))

## 0.5.0 (2026-04-11)


### ⚠ BREAKING CHANGES

* All skill names changed from af-* to flow-*.
Commands like /af-commit are now /flow-commit.

Co-authored-by: Cursor <cursoragent@cursor.com>
* **rules:** Rule files moved from .mdc extension to RULE.md in directories.
Cursor IDE will automatically detect and load rules from new structure.

### Features

* add 'fail fast' strategy to AGENTS rules ([8557845](https://github.com/korchasa/flowai/commit/855784514d0a54f89cfa03ee9141a3ec263cedc1))
* add af-skill-generate-code and context-inefficiency benchmark scenario ([bcd1d50](https://github.com/korchasa/flowai/commit/bcd1d5062dc608217a35a8056c906dfb13d2dac6))
* add Cursor desktop and OpenCode guides to skills catalog ([ed5718e](https://github.com/korchasa/flowai/commit/ed5718eff822af1921085dfc0479fcc17571df05))
* add flow-skill-playwright-cli and update requirements ([e1321c1](https://github.com/korchasa/flowai/commit/e1321c1a032451e2c11b316686e2d8196494e5d9))
* add how-to guide for writing DEP ([723de86](https://github.com/korchasa/flowai/commit/723de86a6d92ad7a6aeeb705ff7a44b4a9d6e414))
* add new commands and enhance existing development workflows ([0926ab2](https://github.com/korchasa/flowai/commit/0926ab25351fc036d8dee32dcb4fecf8f0d2919c))
* add QA command for task verification and cleanup ([73ce2d0](https://github.com/korchasa/flowai/commit/73ce2d0e30f462f8b5d7d67b3bfa7182bd58a8db))
* add reflect command ([27488f2](https://github.com/korchasa/flowai/commit/27488f2d26e8c576dbf4e6cd8736aafe06f91bf7))
* **af-engineer-skill:** add references and scripts ([576ec4d](https://github.com/korchasa/flowai/commit/576ec4dd92b77567d914af0cfc0d7f7e19d25687))
* **af-engineer-subagent:** add subagent engineering skill ([fad0b60](https://github.com/korchasa/flowai/commit/fad0b6070728ddf89eb75700ee195d2e1907a0ca))
* **af-init:** add component inventory and dev commands configuration ([aa42252](https://github.com/korchasa/flowai/commit/aa422520cee9383c5fd293b6d359b26e4ce93233))
* **af-init:** add standard interface commands to project template ([907de72](https://github.com/korchasa/flowai/commit/907de72a23c2a51e199542d77986b72ee8bba5f2))
* **af-init:** improve brownfield workflow and agent template ([70df9b3](https://github.com/korchasa/flowai/commit/70df9b38999f2a91f4ab26fc5acef3454f0851e5))
* **af-init:** move documentation generation from script to agent ([fa66a4b](https://github.com/korchasa/flowai/commit/fa66a4bae492ed1c047de9c6adf3337f4b21ad68))
* **af-init:** preserve PROJECT_RULES on AGENTS regeneration ([82d5968](https://github.com/korchasa/flowai/commit/82d5968912b58e210d96184646ba5a102fe794ec))
* **af-setup-code-style:** add Deno and strict TS setup skills ([e899178](https://github.com/korchasa/flowai/commit/e899178a2fd2d265c28cd7d639f9340fbf5f3d6e))
* **af-skill-ai-skel-ts:** add AI agent scaffold skill ([bc8ac83](https://github.com/korchasa/flowai/commit/bc8ac83faf5593a5d32c2a2f77d2b0beced4f962))
* **af-skill-configure-deno-commands:** add skill for standardizing deno dev commands ([41962cd](https://github.com/korchasa/flowai/commit/41962cd3c777636a839b4626fbf4497fc5c81d71))
* **af-skill-configure-strict-typescript:** add strict TypeScript configuration skill ([dd0f449](https://github.com/korchasa/flowai/commit/dd0f44910c4e4fb3275b521c9b656822a80f275f))
* **agents:** add flow-console-expert subagent ([36ea657](https://github.com/korchasa/flowai/commit/36ea657e5821c63f0d62f13115f0e29a2361b144))
* **agents:** add general-purpose executor agent ([e79843c](https://github.com/korchasa/flowai/commit/e79843cddc537cae605717ea15ed70e475b19d7f))
* **agents:** specify default models for prompt-engineer and skill-executor ([3a24d18](https://github.com/korchasa/flowai/commit/3a24d18aab7099de6def063f148291e66a4e72cf))
* **automation:** add automation pack with SDLC pipeline, role-specific subagents, and benchmarks ([9ad0482](https://github.com/korchasa/flowai/commit/9ad048212608863b5e3a06d96b9c994c33ba8610))
* **bench:** add pack-level AGENTS.md rules benchmarks and relocate templates ([eeb599d](https://github.com/korchasa/flowai/commit/eeb599d1e550da4dc8112be4dff940573775b9fc))
* **bench:** implement secure dockerized execution for benchmarks ([#4](https://github.com/korchasa/flowai/issues/4)) ([ce1d4c1](https://github.com/korchasa/flowai/commit/ce1d4c15745c4f2ac6ec103724016fe6bef1a35a))
* **benchmarks:** add 25 new benchmark scenarios for framework skills ([8673a36](https://github.com/korchasa/flowai/commit/8673a36cbc79ac080714d5f0bb59b4c498d1e6ee))
* **benchmarks:** add benchmark system for subagents ([8b738c5](https://github.com/korchasa/flowai/commit/8b738c574f72c9292d42605d9546a271f3e6f007))
* **benchmarks:** add multi-IDE support via adapter pattern ([#6](https://github.com/korchasa/flowai/issues/6)) ([97b19b8](https://github.com/korchasa/flowai/commit/97b19b88064f4fb943fa42e07c1fcf19aaa03537))
* **benchmarks:** add pack-scoped sandbox isolation and cross-pack reference validation ([2577303](https://github.com/korchasa/flowai/commit/25773036c196d1db43c8f699a1ba5390579f0cba))
* **benchmarks:** generate AGENTS.md from templates, add CLAUDE.md symlinks ([e86502b](https://github.com/korchasa/flowai/commit/e86502bb93c0b5cca4013c4db1d8a69b4ecc0012))
* **benchmarks:** migrate to stream-json, add NO_COLOR support, skip logic ([24338aa](https://github.com/korchasa/flowai/commit/24338aa1eb98a96aace698aa1a43bf3c7c30597e))
* **benchmarks:** switch judge to Claude CLI, add parallel execution and explicit trace IDs ([f75c2f1](https://github.com/korchasa/flowai/commit/f75c2f187fe4c888c2f513099d4f6999712b1357))
* **catalog:** add flow-commit agent for automated commit workflow ([e597da2](https://github.com/korchasa/flowai/commit/e597da2bf6dca338113394e6950c955edfd70f0b))
* **catalog:** add flow-convert-cursor-to-claude skill ([65bd29a](https://github.com/korchasa/flowai/commit/65bd29a60325e85d501a118e7c040c0ed7050f3f))
* **catalog:** add flow-execute and flow-plan agents ([24ad2ba](https://github.com/korchasa/flowai/commit/24ad2ba5e3bfdc95476095b553051b9a08af21cc))
* **catalog:** add flow-skill-deep-research skill and deep-research-worker agent ([43624a6](https://github.com/korchasa/flowai/commit/43624a61dddd0030760b91c2d6c780579a6e4387))
* **catalog:** disable model invocation for engineer and setup skills ([b4670b2](https://github.com/korchasa/flowai/commit/b4670b207af6ff6723dd888096669208c8bfdd08))
* **checks:** add naming prefix validator (NP-1: all primitives must use flowai- prefix) ([d326727](https://github.com/korchasa/flowai/commit/d326727e3aff2beddb7f6d21e546b7b10e136b06))
* **cli:** --version checks for updates and shows update command ([dc0db22](https://github.com/korchasa/flowai/commit/dc0db22023ae52c56cf0fa1d3fde5e1e256bedaa))
* **cli,framework:** add CLI update step to flow-update skill and version hint in IDE guard ([3529b98](https://github.com/korchasa/flowai/commit/3529b98f978c0e2c3a0f1f3c47a5ff38da81d850))
* **cli,update:** complete sync output for all primitive actions + frontmatter validation ([7dbcb5b](https://github.com/korchasa/flowai/commit/7dbcb5be1b5169da50e7e17be93f2a42aa1ca97d))
* **cli:** add --local sync mode; stop tracking .claude/ in git ([705c0d0](https://github.com/korchasa/flowai/commit/705c0d022b94aef2a1389ac9b7b7b29a1e089b77))
* **cli:** add `flowai loop` command for non-interactive Claude Code execution ([913a731](https://github.com/korchasa/flowai/commit/913a7317fb07d04fccbfa3bebb9b5230773e564e))
* **cli:** add `flowai update` self-update subcommand ([0e53a89](https://github.com/korchasa/flowai/commit/0e53a89ad149476f74c0a1c9cb4c42b5de6c48f7))
* **cli:** add migrate subcommand for one-way IDE primitives migration ([219b24a](https://github.com/korchasa/flowai/commit/219b24ad3843dbd016046474b44bb9c50cccdd94))
* **cli:** add non-interactive config generation for -y flag ([d8bffa7](https://github.com/korchasa/flowai/commit/d8bffa73ac469110723dd7ae81bbc4b8630e27ba))
* **cli:** add source override for installing from git branch or local path ([ad80930](https://github.com/korchasa/flowai/commit/ad80930ca92218b7d970cae2b7d5a82e8e632564))
* **cli:** decouple AGENTS.md templates from flowai-init scaffolds ([905ca97](https://github.com/korchasa/flowai/commit/905ca97508cea7e93de5cf748fe32e318e5eb297))
* **cli:** delete excluded framework resources during sync ([72ba321](https://github.com/korchasa/flowai/commit/72ba321260c50d14ff17de13437765704a63514e))
* **cli:** implement cross-IDE user resource sync (FR-10.8, FR-10.9) ([a34059f](https://github.com/korchasa/flowai/commit/a34059f2475d2c1e92f461cbafcd0311a1ead0f6))
* **cli:** interactive update prompt with deno.lock pinning fix ([1040dea](https://github.com/korchasa/flowai/commit/1040deaac22bea796a30297902c6bc0372e75c62))
* **cli:** sync core assets to IDE config dirs ([06a8aba](https://github.com/korchasa/flowai/commit/06a8abac0b2b748ae3018c6f0d45552a7bc9d944))
* command to build CLAUDE.md file using .cursor/rules ([8a82ab1](https://github.com/korchasa/flowai/commit/8a82ab16ce2e3e02d51f618c2d78c851a9823c56))
* **commands:** add analysis and gap filling step to execution workflow ([887b344](https://github.com/korchasa/flowai/commit/887b34445bf03c6e02df566b97769d41ee681eba))
* **commands:** add docs-check command ([79ab673](https://github.com/korchasa/flowai/commit/79ab673123661979e6f9ac1dd23d133668c8f861))
* **commands:** add error analysis workflow ([3367e92](https://github.com/korchasa/flowai/commit/3367e9230dcef65473c32aa3d912db327d6d5407))
* **commands:** add maintenance command ([f24db45](https://github.com/korchasa/flowai/commit/f24db456efe3d8e291ca64b1548514bb97efbca4))
* **commands:** add task-build-claude-md command with implementation script ([4a48cfd](https://github.com/korchasa/flowai/commit/4a48cfd05d4c9e33bbc495e8de62fe9dd9a6a4b1))
* **commands:** automate commit workflow with atomic grouping ([1033c25](https://github.com/korchasa/flowai/commit/1033c25576efc4894942dab6a0b4823cecc04b8a))
* **commands:** enhance init command workflow ([6a4f8c7](https://github.com/korchasa/flowai/commit/6a4f8c7bb66fd199d4bf1e37ace56796bbc0611e))
* **commands:** implement GODS framework and chat-first reasoning in planning ([90aeb21](https://github.com/korchasa/flowai/commit/90aeb213364c631c0b5f2672496997de37e39e92))
* **commands:** reorganize tasks and add agent rules ([88faf75](https://github.com/korchasa/flowai/commit/88faf75ef04fbc271e5c179e204375fb61952417))
* **configure-deno-commands:** require parallel buffered check execution ([5ab5860](https://github.com/korchasa/flowai/commit/5ab5860d8882abf3a14316ee70efee1350a6aaad))
* **core:** add flowai-reflect-by-history skill ([93d649a](https://github.com/korchasa/flowai/commit/93d649a266fa1cafc616102ad8ea455316c915c0))
* **core:** add parallel execution to deno task check and review/commit skills ([e715832](https://github.com/korchasa/flowai/commit/e715832d15bae08df09db261deef34a72d0e9b4a))
* **core:** integrate AskQuestion and SwitchMode tools for interactive clarification ([babd1fe](https://github.com/korchasa/flowai/commit/babd1feab62a47e706a073d6a34ef5e41372ae7e))
* **cursor:** add initial task docs, rule guidelines, and design docs; update README and .gitignore ([03857ee](https://github.com/korchasa/flowai/commit/03857ee3ee04cf567a9c8f62a15ae35d7e51eac9))
* **deno-cli:** add skill for managing Deno capabilities via CLI ([d3b627f](https://github.com/korchasa/flowai/commit/d3b627f496292ea8977b5f2d3298415c7d5b2c59))
* **deno-deploy:** add local debugging protocol and unstable APIs guide ([2e6cee9](https://github.com/korchasa/flowai/commit/2e6cee9be7c851b0f1131b2da3072e4a34c61e5e))
* **deno-deploy:** add skill for managing Deno Deploy cloud services ([e5d4b10](https://github.com/korchasa/flowai/commit/e5d4b1097ed25e2fbdaed8513dbc30758a074fac))
* **devcontainer:** add Claude Code auth forwarding from macOS Keychain ([99d3fa7](https://github.com/korchasa/flowai/commit/99d3fa771b609fe624ff54c89a8f66b3ee0236e4))
* **devcontainer:** add gh CLI auth and git credential helper to setup-container.sh ([3bd9387](https://github.com/korchasa/flowai/commit/3bd93879597115155278473158b555388ecf9378))
* enforce IDE-agnostic language and update skills ([90fb207](https://github.com/korchasa/flowai/commit/90fb207000082335d74d9e837cdf85d3d96defc7))
* **engineer-rule:** update Claude Code rule semantics based on experimental verification ([44986cf](https://github.com/korchasa/flowai/commit/44986cf377f7f86dee11959391c01c2327a2d0ea))
* **engineer:** add OpenCode IDE support to all engineer skills and docs ([1e50994](https://github.com/korchasa/flowai/commit/1e50994637e4c8beb7f37e20bda38798390e0ba1))
* **experiments:** add sweep subsystem and claude-md-length study ([d4a4a23](https://github.com/korchasa/flowai/commit/d4a4a238f4e663d0eced725cdac081068eeea1af))
* extend frontmatter for skills and agents with model tiers ([c06eea6](https://github.com/korchasa/flowai/commit/c06eea6f6e1d83bb6bdb7a2acfe8adac5356befa))
* **flow-cli:** add self-update check against JSR registry ([8c63c5e](https://github.com/korchasa/flowai/commit/8c63c5e6bb1b10aa2a65db5e9a4f9fcd82cb202e))
* **flow-commit:** enforce consolidation-first commit grouping ([78acd15](https://github.com/korchasa/flowai/commit/78acd158961d70562c0b03fdf02145c3c6ddc022))
* **flow-init:** add 'no tables in chat' rule to AGENTS template ([e8a2d65](https://github.com/korchasa/flowai/commit/e8a2d65eaead9895502654c3cb0f492509f085f3))
* **flow-init:** add CLAUDE.md symlink step and fix evidence references (FR-19) ([cbde0d4](https://github.com/korchasa/flowai/commit/cbde0d43bedbed15abdbae22ba9e112c110dcf27))
* **flow-init:** add Deno tooling option to interview ([fbf5151](https://github.com/korchasa/flowai/commit/fbf515151e81b7d9b6d9ddd092f3b404c3d1892a))
* **flow-init:** split AGENTS.md into domain-scoped files with manifest-driven generation (FR-12) ([1a08122](https://github.com/korchasa/flowai/commit/1a0812217d6cef9722c453cbce4dc628f226c0d6))
* **flow-reflect:** add undocumented discoveries and automation opportunity analysis ([7071875](https://github.com/korchasa/flowai/commit/7071875ab0379cc917fd64cc2b9b26c631b6ba2c))
* **flow-skill-executor:** add introduce-yourself step to workflow ([3ad6d54](https://github.com/korchasa/flowai/commit/3ad6d5421294d0fb04875e1cd3b57475d89f0216))
* **flow-skill-setup-ai-ide-devcontainer:** add feature discovery step and catalog (FR-20.11) ([29fef36](https://github.com/korchasa/flowai/commit/29fef36147e8006087e72ca4a8ef8dd8f168f6e9))
* **flow-skill-setup-ai-ide-devcontainer:** complete FR-20 coverage gaps (SDS, benchmarks, multi-CLI) ([7d6e54d](https://github.com/korchasa/flowai/commit/7d6e54d4a329764fa241c6a2265b377079b1a44a))
* **flowai-plan:** improve variant selection flow and fix interactive benchmark infrastructure ([1b47450](https://github.com/korchasa/flowai/commit/1b474503a61d12d60b03baa1edefb04225056d98))
* **framework,cli:** implement pack system — flowai-* renaming, hooks/scripts, rich sync output ([5662396](https://github.com/korchasa/flowai/commit/56623963e4c7bb3c914770dadce43ba4c20383e2))
* **framework:** add clarity review criterion and TS no-nested-ternary rule ([67c78a8](https://github.com/korchasa/flowai/commit/67c78a81528df332e3ad486f4b421b80b22ce42f))
* **framework:** add explicit git diff commands to flow-update skill ([3dab615](https://github.com/korchasa/flowai/commit/3dab6157ac6f0f159c55301642fcb8964a282508))
* **framework:** add flow-update skill and CLI IDE context guard ([e4c072f](https://github.com/korchasa/flowai/commit/e4c072fd386c85bf2d3975fe0c90c19e8352cf15))
* **framework:** add interactive-teaching-materials skill ([bbbda6e](https://github.com/korchasa/flowai/commit/bbbda6e1f19a1c0e07b9310d8fe642a9da433b82))
* **framework:** add skill adaptation to flowai-update ([47fdfc6](https://github.com/korchasa/flowai/commit/47fdfc6d13ef7adfb7ee027be7aa3277ecc5f056))
* **framework:** enrich variant analysis with Risks and Trade-offs ([15fe5cd](https://github.com/korchasa/flowai/commit/15fe5cdcfb668f323044f6b52ff61a69ce4cf67a))
* **framework:** mandatory Documentation Audit with gate and report template ([7e90ff5](https://github.com/korchasa/flowai/commit/7e90ff5be963fbf9c6e80abac3295e9f64ad89e2))
* **framework:** migrate benchmarks and runner to pack structure ([4b8161b](https://github.com/korchasa/flowai/commit/4b8161bab811afb3d9105fa9738e55c978a9bc1a))
* **framework:** migrate whiteboard from single file to per-session directory ([97419e3](https://github.com/korchasa/flowai/commit/97419e3a71077db1852478a9102489ba8a8e7b2e))
* **framework:** propagate FR-<ID> traceability rule to AGENTS template ([6f44e67](https://github.com/korchasa/flowai/commit/6f44e67ec90897458bbf76bfeb8605a5e6c6e710))
* **hooks:** add flowai-session-init-docs SessionStart hook ([bb89fdd](https://github.com/korchasa/flowai/commit/bb89fdd3677472114563e149849df684a6ad443a))
* **hooks:** add framework hooks with IDE-specific config generation ([729fa34](https://github.com/korchasa/flowai/commit/729fa34ac3352ccc9054ee57a1af149cc9033f62))
* implement unified benchmark trace with dashboard and skill grouping ([5474dfb](https://github.com/korchasa/flowai/commit/5474dfbe9c23487c0dd47e48248e1b60f3e8c0b7))
* **install:** add --yes/-y flag for non-interactive execution ([af87bc2](https://github.com/korchasa/flowai/commit/af87bc2a72791b84ee2dc894773e9329beb11188))
* **install:** add global installer for per-IDE agent/skill symlinks (FR-10) ([94817b5](https://github.com/korchasa/flowai/commit/94817b5a2118a8b1eae9c2d88b2de6cef6c70ce2))
* **install:** add remote execution and shell bootstrap (FR-10.6) ([b6de621](https://github.com/korchasa/flowai/commit/b6de621cd0b5cd1cb7ffd77348b2655fc15963ee))
* integrate product vision into AGENTS.md and af-init ([#5](https://github.com/korchasa/flowai/issues/5)) ([2d786db](https://github.com/korchasa/flowai/commit/2d786db3aed034fe92afe8bcf852516f883b284a))
* introduce .dev/ SPOT directory with symlink-based multi-IDE support ([9ac2a13](https://github.com/korchasa/flowai/commit/9ac2a1318ddde135193dac725088cfab790cc880))
* **maintenance:** add deno task scripts and config ([1a14040](https://github.com/korchasa/flowai/commit/1a140403747efab3a485954007f71444b61caf82))
* **mcp:** add configuration for Cloudflare browser rendering server ([d7e202f](https://github.com/korchasa/flowai/commit/d7e202fbfc3a59eb6300790fdbc847dae06ffe3f))
* migrate framework Python scripts to Deno/TypeScript (FR-13) ([0a778c1](https://github.com/korchasa/flowai/commit/0a778c1fc7e37ce41135b52f91c9f25efbb1955e))
* **pipeline:** add compact SDLC pipeline with Design and Review agents ([f2eb799](https://github.com/korchasa/flowai/commit/f2eb799f998f82dbd7e36a6a405095b272244629))
* **pipeline:** add flowai-pipeline-sdlc — local SDLC pipeline without GitHub ([cd20ac2](https://github.com/korchasa/flowai/commit/cd20ac23242922f741994388d277d251b0d99aba))
* **planning:** add Plan Persistence rule to save plans to whiteboard.md ([e00c89f](https://github.com/korchasa/flowai/commit/e00c89fd8100c870a6ca6c4b91569b72cdedbfed))
* replace /check with iterative /check-and-fix command ([94f7627](https://github.com/korchasa/flowai/commit/94f762709f2a34571833eb455163aada3d825e5c))
* **rules:** add skill-creator guide and scripts ([f5961dc](https://github.com/korchasa/flowai/commit/f5961dcbb393643b00df2401d790eda051ced94f))
* **scripts:** auto-disable ANSI colors when running under Claude Code ([7550a00](https://github.com/korchasa/flowai/commit/7550a00d0f53b77c933c657402def55916357cd8))
* **settings:** update permissions and add additional directories for flow-review-and-commit ([5e81f60](https://github.com/korchasa/flowai/commit/5e81f60d8524b75c7cf0e5a60dbd0480c020cda5))
* **skills:** add flow-spec skill for phased feature specifications ([294a12c](https://github.com/korchasa/flowai/commit/294a12cc54e433909f773500344791e5cdabbbb9))
* **skills:** add flowai-adapt command for standalone primitive adaptation ([fc206e8](https://github.com/korchasa/flowai/commit/fc206e834aff58a066c62b455df40a89eb77b29d))
* **skills:** add instruction coherence and tooling relevance checks to flowai-maintenance ([5d66f8a](https://github.com/korchasa/flowai/commit/5d66f8ac3d0c6542de8aad66a9976546c4763c0b))
* **skills:** add pre-flight project check to flowai-review ([9820c3c](https://github.com/korchasa/flowai/commit/9820c3c29b755d16f578d0be960277ab92df2a52))
* **skills:** close FR-21.3–21.6 universal skill & script requirements ([fe11fad](https://github.com/korchasa/flowai/commit/fe11fad59d704d6b17630f6a0e8bf9646cf54426))
* **skills:** enforce FR-21.1 agentskills.io compliance with validation and fixes ([c7d1b36](https://github.com/korchasa/flowai/commit/c7d1b362aa22bc82abc4377c2afe7cb706f7c0cb))
* **skills:** enforce FR-21.2 cross-IDE script path resolution ([971f660](https://github.com/korchasa/flowai/commit/971f660d05c4b5bbebdc7c5c3dd126a55ac3d2c5))
* **skill:** update flow-skill-analyze-context to focus on total cost estimation ([fed8ba2](https://github.com/korchasa/flowai/commit/fed8ba2e59a7ca26659c6763ca8af704adc97d8b))
* **sync:** implement user commands synchronization across IDEs ([f5471a7](https://github.com/korchasa/flowai/commit/f5471a75c9192b1b1fa36838bad02e280c96d0ac))
* **traceability:** add FR-* code-to-SRS traceability with verification script ([9a45172](https://github.com/korchasa/flowai/commit/9a45172e11c132fa4a7601b27c21e6697c860176))
* **traceability:** add FR-* code-to-SRS traceability with verification script ([5a6466e](https://github.com/korchasa/flowai/commit/5a6466e2342cb9af0242a9c1a28070bc2db88cfa))
* universal agent format + flow-cli distribution ([#7](https://github.com/korchasa/flowai/issues/7)) ([45ad03e](https://github.com/korchasa/flowai/commit/45ad03e200589c2a87644ef116ff35c4482ff41f))
* update /investigate command with iterative workflow ([99ee7f0](https://github.com/korchasa/flowai/commit/99ee7f01cbf1d103c41673fa73575e92a3d70abb))
* update commands ([a629309](https://github.com/korchasa/flowai/commit/a629309ce4d7f7bdd7c4f14b1217d26dbe240456))


### Bug Fixes

* **af-init:** align documentation generation with standard schema ([513960a](https://github.com/korchasa/flowai/commit/513960a3b8a392babcdd23b171f9ec3236cca1b3))
* **bench:** correct checklist items in flowai-update benchmarks ([c33f73a](https://github.com/korchasa/flowai/commit/c33f73ab400d8f3a4229b0f3aaec9aa47ec2563d))
* **benchmarks:** add interactive mode to review scenarios (P3) ([c7f96d8](https://github.com/korchasa/flowai/commit/c7f96d88621d4ab4b74eca5b95f7703abecbe151))
* **benchmarks:** fix P5 strict checklists — skill fixes and interactive mode ([021a1f4](https://github.com/korchasa/flowai/commit/021a1f49c4ddca8fbdb0df3c6e796d5f34b655ef))
* **benchmarks:** fix P6 deterministic failures in flow-commit scenarios ([5767164](https://github.com/korchasa/flowai/commit/576716442a4feb1781db1237d54c314a36bc09a9))
* **benchmarks:** handle dynamic exit_code_zero in score test ([d85da90](https://github.com/korchasa/flowai/commit/d85da90d3b165645e313db589d457015146bb5d3))
* **benchmarks:** isolate sandbox with git init to prevent agent escaping to parent repo ([27d5386](https://github.com/korchasa/flowai/commit/27d5386ca57b23fffb977e536058d69fd9165209))
* **benchmarks:** overhaul benchmark infrastructure for reliability ([057e140](https://github.com/korchasa/flowai/commit/057e1406e0b6594a3fb7fb98f2f5d78236929d15))
* **benchmarks:** pass judge evidence via file to avoid E2BIG crashes ([c495e47](https://github.com/korchasa/flowai/commit/c495e471ac20c9877cfedb83f2c716e7d31463c9))
* **benchmarks:** switch engineer-skill/subagent scenarios to .cursor/ to avoid CLI write block ([3558527](https://github.com/korchasa/flowai/commit/355852710ea2d6428aa58d7f9a80dbfaa80d6b2b))
* **benchmarks:** update paths after pack migration, remove stale fixturePath overrides ([94fcc98](https://github.com/korchasa/flowai/commit/94fcc98348b1f61b6a6bf5f54f2e330095d8114c))
* **ci:** exclude integration tests from check (API/env dependent) ([145a126](https://github.com/korchasa/flowai/commit/145a12672bbd3145b51c87308a4a832add522cf5))
* **ci:** pass --config to deno install --global in verify-install job ([0a5a6b4](https://github.com/korchasa/flowai/commit/0a5a6b41c33668c161fde8da23b712cc494ae7ab))
* **ci:** resolve non-existent tag in release notes generation ([2536259](https://github.com/korchasa/flowai/commit/2536259d8112defb6a2082ee66c318e4cdb4991a))
* **ci:** stop tracking generated flowai-hooks.json ([b069ed2](https://github.com/korchasa/flowai/commit/b069ed25bdc757fbee01be480bafa840f2c32816))
* **cli,framework:** clarify flowai sync subcommand in IDE context ([dd00d61](https://github.com/korchasa/flowai/commit/dd00d61f58f4b12dc0db239356d659674c92269e))
* **cli:** add explicit type annotation to cliffy action callbacks ([53c8674](https://github.com/korchasa/flowai/commit/53c86749b98ba7ca6f38f611b6abb5fd2de46db5))
* **cli:** exclude benchmarks and test files from skill distribution ([e98290d](https://github.com/korchasa/flowai/commit/e98290d779b09ce374ac966279a0fb74bfa81f55))
* **cli:** resolve TS2345 in cliffy action callbacks, add deno check to task-check ([4e98269](https://github.com/korchasa/flowai/commit/4e98269fd5b523813cee64df0af43fbe66a53701))
* **cli:** run sync integration test in temp dir to avoid side effects ([33da8f6](https://github.com/korchasa/flowai/commit/33da8f65ec0489418c8d8ef721eb0822e9a84cc7))
* **config:** remove source reference from .flowai.yaml ([c74dd95](https://github.com/korchasa/flowai/commit/c74dd9534270515cdc5054b28841f53e277ec844))
* correct deno fmt exclude config and sync flow-review whiteboard path ([3f61915](https://github.com/korchasa/flowai/commit/3f619156b6cc30288626bd1bcc8434059467e86a))
* **devcontainer:** fix OAuth auth, volume ownership, and error masking in templates ([941000a](https://github.com/korchasa/flowai/commit/941000ac960f7707777ab35313fcabe4b2b55fa0))
* **devcontainer:** switch Claude Code install to official script, expand features catalog ([4954d73](https://github.com/korchasa/flowai/commit/4954d738dbe01c0aa70e2d1ea6d14a28c002371e))
* **devtools:** correct Claude Code rule format in engineer-rule skill ([f8477bb](https://github.com/korchasa/flowai/commit/f8477bb76fa0e6fa88400c22fe086a3dc0a9f595))
* **docs:** correct spelling in plan.md instructions ([c83d897](https://github.com/korchasa/flowai/commit/c83d89718c7cf819634d0373afa5aea0b4263f45))
* **docs:** remove extraneous command from installation instructions in README ([4ab2137](https://github.com/korchasa/flowai/commit/4ab21379c4bee9fd01c629f9040faa94e33498de))
* **docs:** update AGENT.md references to AGENTS.md ([988d72e](https://github.com/korchasa/flowai/commit/988d72e5abd36a35878c7d213af3c2cf49074a0e))
* **docs:** update migration instructions in migrate-run-ts.md ([3f8c58a](https://github.com/korchasa/flowai/commit/3f8c58a58cbb2322c4831f32572a4c525b8b6752))
* **flowai-plan:** enable interactive mode in basic benchmark ([7e1357e](https://github.com/korchasa/flowai/commit/7e1357e0d498d1fab7dc354f78f0465439222f44))
* **flowai-review:** add deletion guard for entire directories ([f7bf231](https://github.com/korchasa/flowai/commit/f7bf2311595d8ae987ae0ea632386400465e6b63))
* **fmt:** format benchmark file that broke CI ([224a4a7](https://github.com/korchasa/flowai/commit/224a4a71c4cc13779177d4a19c0b000cb0f676bb))
* **framework:** use system temp dir instead of _research_tmp in deep-research skill ([bb37250](https://github.com/korchasa/flowai/commit/bb372500b31dfa3b5dc1746df960285c2a0e73b8))
* **hook:** isGitCommit handles quoted strings, -c flags, and subshells ([7b5e194](https://github.com/korchasa/flowai/commit/7b5e1943c5731cecf570775e60bb83f4d8b61ad0))
* **install:** use full jsr: specifier for remote execution compatibility ([0da4a94](https://github.com/korchasa/flowai/commit/0da4a94955c6716b80b2667d7fab040df97a4838))
* **plan:** make critique step automatic instead of asking permission ([65e801b](https://github.com/korchasa/flowai/commit/65e801bd8e6543c2b6f07dc0ff8586e609557615))
* **publish:** un-exclude generated artifacts from JSR publish ([0bb79f3](https://github.com/korchasa/flowai/commit/0bb79f38d88db640d4643f596ac2ab241adf7021))
* **scripts:** use jsr: specifier in generate_agents.ts; close 10 FR-21 criteria ([7d14e0a](https://github.com/korchasa/flowai/commit/7d14e0aaf29fd4b26b7d34ab9e9ef07df9d43168))
* **security:** bump next from ^14.0.0 to ^15.5.10 in benchmark fixture ([ba4e081](https://github.com/korchasa/flowai/commit/ba4e0813868644f278182b909d4e308cb6365498))
* **skill:** make asset artifact verification unconditional in flowai-update ([b1b6817](https://github.com/korchasa/flowai/commit/b1b68177a389f223f11e5cf7c91671d65d0c0a18))
* **skills:** correct script path in analyze-context and remove --headed flag from playwright-cli ([e6a4a5c](https://github.com/korchasa/flowai/commit/e6a4a5ca95affafd344b5042904a9726108ffeb1))
* **update:** handle invalid YAML in parseFrontmatter gracefully ([e66c605](https://github.com/korchasa/flowai/commit/e66c605d111ff3131120644243d89bc266280f49))


### Continuous Integration

* **release:** merge CI jobs into single pipeline with standard-version automation ([acbfc03](https://github.com/korchasa/flowai/commit/acbfc03c4a94402b3244a66b25386884ecab6aaf))


### Build System

* add CI integrity checks and update judge model ([cf9552e](https://github.com/korchasa/flowai/commit/cf9552e454a160c5cf434eaf2bc8f549f48bd3af))
* **ci:** add custom release notes generation from conventional commits ([fac8e38](https://github.com/korchasa/flowai/commit/fac8e38ff9ea519160621ce0f0db2f0afe96afe5))
* **ci:** pin Deno to 2.7.11 to fix fmt mismatch ([0eca993](https://github.com/korchasa/flowai/commit/0eca993a707172175266d8be8a4cfbe93380145b))
* **ci:** pin Deno to 2.7.4 and revert HTML formatting ([1295040](https://github.com/korchasa/flowai/commit/1295040d67a543d8bafc0cdce43a5fdd69edd750))
* **ci:** pin Deno version to 2.7.11 ([1cee3d3](https://github.com/korchasa/flowai/commit/1cee3d3de6b7a5615b8710d04dfe43a196520b0c))
* exclude markdown files from formatting, cleanup worktrees.json ([2c2a2fe](https://github.com/korchasa/flowai/commit/2c2a2fea6466d91d720c6c4db5a4b9aa92e64918))
* pin GitHub Actions to SHA checksums ([9b06f47](https://github.com/korchasa/flowai/commit/9b06f47d34f859789d0ed5a28261cd4bc534c1a0))
* update deno.lock ([ef9543f](https://github.com/korchasa/flowai/commit/ef9543f0193e226ce62bd719764b17a716fdd605))


### Agent Changes

* add Benchmark TDD flow to project instructions ([ae12daa](https://github.com/korchasa/flowai/commit/ae12daa5de8c4d5e4a26b125fbe8a6f55841cfdb))
* add evidence links to all acceptance criteria in SRS ([d819ee4](https://github.com/korchasa/flowai/commit/d819ee4bb77ee8d1349fbb9c2427a7f9cebd107c))
* add relative paths rule to AGENTS.md and template ([605e556](https://github.com/korchasa/flowai/commit/605e556454eb40bc1073dfc23f3e724d9bd6c86e))
* **AGENTS:** update guidelines to include post-session review and evidence provision ([f3927e3](https://github.com/korchasa/flowai/commit/f3927e3ede008971910de28047e84ed65c8dd157))
* **commit-review:** separate responsibilities between review and commit, add whiteboard cleanup ([c79d0bc](https://github.com/korchasa/flowai/commit/c79d0bc2ed018ff033705b31afdca9894e2f0089))
* **core:** add dynamic doc discovery, whiteboard context, and parallel delegation benchmarks ([54656b6](https://github.com/korchasa/flowai/commit/54656b6b0042171ef90efcb764af5b778468fed6))
* fix inconsistent punctuation in project rules ([9138896](https://github.com/korchasa/flowai/commit/91388969495ec3e4531fdf6fbc28709115399050))
* **flow-commit:** add agent: commit type for AI config changes (FR-11) ([f11dcbc](https://github.com/korchasa/flowai/commit/f11dcbce601d651801ef09b6e5c231cc9b2fb5d5))
* **flow-commit:** add suggest-reflect step after commit ([00a6910](https://github.com/korchasa/flowai/commit/00a69102ef599110f29161c32ac4506c79f7ca66))
* **flow-engineer-hook:** add cross-IDE hook docs and benchmarks (FR-14, FR-15, FR-16) ([202657e](https://github.com/korchasa/flowai/commit/202657e1dbbf5e1b479d2c0eb9e643605aa08f44))
* **flow-review-and-commit:** implement composite review+commit command (FR-18) ([5e512cf](https://github.com/korchasa/flowai/commit/5e512cf23b9ed58112c68b3321692ecb3933e545))
* **flow-review:** inline workflows in composite skill, add sync check and benchmarks ([f804d83](https://github.com/korchasa/flowai/commit/f804d8304d93fd72eb0eb678eb7774ac90884fa2))
* **flow-skill-setup-ai-ide-devcontainer:** add devcontainer skill, update FR-10/FR-20 requirements ([0408c38](https://github.com/korchasa/flowai/commit/0408c38dd0e8ba2395d8cd2cd9da00c16b472c43))
* **flowai-commit:** add missing CLAUDE.md symlink in dynamic-doc-list fixture ([6271040](https://github.com/korchasa/flowai/commit/6271040a6de00d49a00d55ce9ee448dce0d8f04c))
* **flowai-reflect:** add cross-session pattern analysis ([d49b1a4](https://github.com/korchasa/flowai/commit/d49b1a40744d92f87ee5015e6117c1a5d74fdea3))
* maintenance — fix flow-* naming, improve skill instructions, add JSDoc ([c247581](https://github.com/korchasa/flowai/commit/c247581f535255858c9f096487e7d9f2f74dea60))
* replace bare @std/ specifiers with jsr: for standalone script independence ([be2839f](https://github.com/korchasa/flowai/commit/be2839f91cad7d3885a1a225e30d5ced36f09c98))
* replace flow-qa with flow-review combining QA and code review roles ([4149a7b](https://github.com/korchasa/flowai/commit/4149a7b8a2240362c1205e86cd16fc10c3e148b5))
* resolve IDE support scope to 3 IDEs (FR-17) ([5355740](https://github.com/korchasa/flowai/commit/5355740b4615d0e8da9ccaa13a6d6212a962ce7e))
* use portable <this-skill-dir> placeholder for bundled script paths ([07b005d](https://github.com/korchasa/flowai/commit/07b005d203a9764101131d41e99d502eb0bd0f67))


### Styles

* **agents:** normalize markdown formatting in agent definitions ([b1bc8d1](https://github.com/korchasa/flowai/commit/b1bc8d1ece5b9a489ed20b1f0866063e8e31c720))
* apply deno fmt formatting ([d6753be](https://github.com/korchasa/flowai/commit/d6753bec8f2bfe689bc054e8dbd4dc41e2967a14))
* **benchmarks:** apply deno fmt formatting ([5e4d78d](https://github.com/korchasa/flowai/commit/5e4d78ddfb317936c46d11f70a98842b1d05406c))
* **benchmarks:** fix quote consistency in consolidate scenario ([3b8d006](https://github.com/korchasa/flowai/commit/3b8d006f800ecf9a387451aca5d134dd780589f0))
* **cli:** fix formatting after merge conflict resolution ([ed79a16](https://github.com/korchasa/flowai/commit/ed79a16e90b596b4893e81165ebc2d5d5f91877b))
* **cursor:** add dependency injection rules for TypeScript classes ([e388495](https://github.com/korchasa/flowai/commit/e38849505fd91190b351563d48cc247882500d64))
* **cursor:** unify headings and formatting in rules and commands ([f6eedc5](https://github.com/korchasa/flowai/commit/f6eedc5be477f69ecc409f9fc061ffb3d2189c01))
* fix trailing whitespace in deno-cli skill ([b1ba46c](https://github.com/korchasa/flowai/commit/b1ba46c6ceff064af92e8bd01fa59266bc1b07bf))
* format benchmark code ([0136679](https://github.com/korchasa/flowai/commit/0136679876e3bc161e21ebafb9fb25685f578faa))
* format cursor skills and agents documentation ([8dc8693](https://github.com/korchasa/flowai/commit/8dc869338c0b2c0dcbea1620028d1d14db63b3d4))
* reformat HTML assets for current Deno fmt rules ([d70d0e4](https://github.com/korchasa/flowai/commit/d70d0e4e422408f24a4391afcc26bdad81e5a17c))
* reformat HTML assets for Deno 2.7.11 fmt rules ([58aec09](https://github.com/korchasa/flowai/commit/58aec0920bbf386f6f381c04df3446a0ac54de7e))
* remove backticks from todo_write in SKILL.md files ([4e62f0d](https://github.com/korchasa/flowai/commit/4e62f0d908ecdfce3857640d4209755400ebe4cb))
* remove emojis from benchmark writing skill ([f72e456](https://github.com/korchasa/flowai/commit/f72e4563ac51d753f85fdf0fc6228a0e8ac90404))
* sync .claude/ from framework and apply formatting fixes ([bec1efb](https://github.com/korchasa/flowai/commit/bec1efbcde39f19cbb59549447fc19b5268d7cc9))


### Chores

* add session-init-docs hook config, format memory files ([2bd090c](https://github.com/korchasa/flowai/commit/2bd090cd67a1e490d949877b2504cadae0810e74))
* add worktrees configuration ([985a756](https://github.com/korchasa/flowai/commit/985a75672783c4022109a1c161d4616a7d084400))
* **benchmarks:** tune scenario timeouts, interactive mode, and params ([cfc7031](https://github.com/korchasa/flowai/commit/cfc703179b561d6ec739ad395026ce005589d98b))
* cleanup obsolete rules and update task command instructions ([6034fca](https://github.com/korchasa/flowai/commit/6034fca04ca56796ac5349f842468025e3e8649e))
* **commands:** move build CLAUDE to alpha draft ([107cdfe](https://github.com/korchasa/flowai/commit/107cdfec04029fdb868d0e6fe7652caf9e4dfbb7))
* configure sessionDocs for session-init-docs hook ([b8ef50f](https://github.com/korchasa/flowai/commit/b8ef50fa584fb462b806159db1408ddc82b354e8))
* configure sessionDocs for session-init-docs hook ([6796908](https://github.com/korchasa/flowai/commit/6796908beb3b1de9c015c1b4f50b7a9c759213d2))
* **cursor:** update commands and add Dockerfile rules ([773c1d1](https://github.com/korchasa/flowai/commit/773c1d18be321c504786a8769690dfbebaccc46b))
* **framework:** update flowai framework ([a5ab3d6](https://github.com/korchasa/flowai/commit/a5ab3d6f15859a6bb275fa0ba7429aeb42253066))
* **framework:** update flowai framework ([6f9d2c9](https://github.com/korchasa/flowai/commit/6f9d2c9de3b0dc055e6658504baad39c53f18442))
* **framework:** update flowai framework ([7421bc6](https://github.com/korchasa/flowai/commit/7421bc6950ee4ad375bfa657fe060c4b8d0a4af5))
* **framework:** update flowai framework ([7cd006f](https://github.com/korchasa/flowai/commit/7cd006f55db7b905485a2dcb0c2447aae41723f2))
* **framework:** update flowai framework to 0.4.18 ([7af3b2f](https://github.com/korchasa/flowai/commit/7af3b2f6b742da38c9be2bba8d93deed68098a03))
* gitignore pipeline runs and update flowai config ([48807b4](https://github.com/korchasa/flowai/commit/48807b443b677d1daf43ee00d25d7e766e6f19b0))
* maintenance sweep — refactor trace.ts, fix design.md, add AGENTS.md and JSDoc ([db8f09c](https://github.com/korchasa/flowai/commit/db8f09cf917098faab49bb086fabdd269eaea734))
* **release:** 0.3.0 ([c30b32d](https://github.com/korchasa/flowai/commit/c30b32d76d2bcebbe3f8334836ae05cb4f3b0033))
* **release:** 0.3.1 ([bde8398](https://github.com/korchasa/flowai/commit/bde83987a6af4f654734fde305b9073fec72d3d0))
* **release:** 0.3.2 ([6dda833](https://github.com/korchasa/flowai/commit/6dda833ef48a66724c91abdd924c10048dcd9421))
* **release:** 0.3.3 ([961e332](https://github.com/korchasa/flowai/commit/961e332c3c27c8ce047cd07ca242461aaff8ebb8))
* **release:** 0.3.4 ([c7e9ec2](https://github.com/korchasa/flowai/commit/c7e9ec2b3b9b2ba2b2f8d0d863340fc62b843254))
* **release:** 0.3.5 ([850f04f](https://github.com/korchasa/flowai/commit/850f04fedeef32f5e1d1b5f43346ef72e24fbe77))
* **release:** 0.3.6 ([d36188f](https://github.com/korchasa/flowai/commit/d36188fc214be24fec1daa9ff45b0729ab37d798))
* **release:** 0.3.7 ([781552b](https://github.com/korchasa/flowai/commit/781552b0708d7ff4a086675c3bd9a5dbc5de7852))
* **release:** 0.3.8 ([0f1e134](https://github.com/korchasa/flowai/commit/0f1e134980341562285594881c93fa286b347ae1))
* **release:** 0.3.9 ([d9f4214](https://github.com/korchasa/flowai/commit/d9f42149d46bf71678ce4031cc6c86b730c20882))
* **release:** 0.4.0 ([5874b03](https://github.com/korchasa/flowai/commit/5874b03c0987ca416caabb61dbba4ff79426e763))
* **release:** 0.4.1 ([109f7b4](https://github.com/korchasa/flowai/commit/109f7b4822f01bcc33145bdc0b7557bda7c3a43e))
* **release:** 0.4.10 ([1c93bd3](https://github.com/korchasa/flowai/commit/1c93bd3222034ef079577c4de972d5c5894293a9))
* **release:** 0.4.11 ([b2ffdfa](https://github.com/korchasa/flowai/commit/b2ffdfa6a27689b9c642faa477f6c6bc1c941421))
* **release:** 0.4.12 ([56181c2](https://github.com/korchasa/flowai/commit/56181c2a1db5863fd6b742db86165f2e2b50bf29))
* **release:** 0.4.13 ([4575b2c](https://github.com/korchasa/flowai/commit/4575b2c933fc66bfdd776d0a99fcd5dd410102b7))
* **release:** 0.4.14 ([15f62ac](https://github.com/korchasa/flowai/commit/15f62ac4b3d675a85b23c00f57cf670f81b7272a))
* **release:** 0.4.15 ([15b26da](https://github.com/korchasa/flowai/commit/15b26da719482ddd482d1652d57dfa1f902a46b2))
* **release:** 0.4.16 ([b483111](https://github.com/korchasa/flowai/commit/b483111c748d54de8bd0dbac5525e601f695df0f))
* **release:** 0.4.17 ([a0b2102](https://github.com/korchasa/flowai/commit/a0b2102d6d6c57d6783ed693ef1d28ef279c01bd))
* **release:** 0.4.18 ([bceaf83](https://github.com/korchasa/flowai/commit/bceaf834783e883786cea92cc4b260715e17dfae))
* **release:** 0.4.19 ([5405447](https://github.com/korchasa/flowai/commit/54054470d22ad46736f80e62b21b5c58e7334534))
* **release:** 0.4.2 ([5481251](https://github.com/korchasa/flowai/commit/548125117ca5e1359559eeaed70da444c8de4e4d))
* **release:** 0.4.20 ([d9aef6b](https://github.com/korchasa/flowai/commit/d9aef6b4f31fc39586592653e87d927d4f94a06d))
* **release:** 0.4.3 ([e1b6b60](https://github.com/korchasa/flowai/commit/e1b6b600323f2f06fdbcabede1c676ad476aaf9e))
* **release:** 0.4.4 ([0037be2](https://github.com/korchasa/flowai/commit/0037be2c5441214b53152ad280e40a60037008c5))
* **release:** 0.4.5 ([bd95cc6](https://github.com/korchasa/flowai/commit/bd95cc62d0c75a4cdcadb892dd5760d2f571770f))
* **release:** 0.4.6 ([fa10fe9](https://github.com/korchasa/flowai/commit/fa10fe9ce2d1c50f5039ea813d769151cde332ad))
* **release:** 0.4.7 ([cadaf24](https://github.com/korchasa/flowai/commit/cadaf249aa1574bd2c45f6054448e10087e6238f))
* **release:** 0.4.8 ([4a05557](https://github.com/korchasa/flowai/commit/4a05557a45666b0aaf4049e420a88ce0dbcf3932))
* **release:** 0.4.9 ([5b8ad48](https://github.com/korchasa/flowai/commit/5b8ad48c054d6de27f6116ecf18d7b3ab858e30e))
* remove .claude/ from tracking and add to .gitignore ([96ec644](https://github.com/korchasa/flowai/commit/96ec644e427cad4e9180d2ea9f53420c65f12443))
* remove .flowai/runs/ from tracking ([02aa0d2](https://github.com/korchasa/flowai/commit/02aa0d261eb9314560ee54dcdd6f235cc4f71f17))
* remove deprecated commands and rules ([d35ff91](https://github.com/korchasa/flowai/commit/d35ff9159dd3ab3a1aad1d920f31f9185330023d))
* remove deprecated settings.json and whiteboard.md files ([099dec0](https://github.com/korchasa/flowai/commit/099dec056c3e366f9a1da06cb335f3fa3b12b7b9))
* remove flowai-example and prevent re-creation ([f65bed4](https://github.com/korchasa/flowai/commit/f65bed4108857fa9fb6524de9e11014ad56b2e58))
* remove obsolete R&D tasks format documentation ([96bb277](https://github.com/korchasa/flowai/commit/96bb27799fc03f5cf2908594fc60acc257235652))
* remove write-skill command ([c099095](https://github.com/korchasa/flowai/commit/c099095c935357ec322262b508143f071f2adc90))
* **scripts:** add IDE environment detection utility script ([c5566c0](https://github.com/korchasa/flowai/commit/c5566c03fc9b63c876057b464dc08708d86aa759))
* sync framework skills/agents via flow-cli ([2a6db9a](https://github.com/korchasa/flowai/commit/2a6db9a070f47c0b15cdfbb7571856a393e56e7b))
* update .gitignore and add .cursorignore ([800f44a](https://github.com/korchasa/flowai/commit/800f44a1c90cba60be40b2eb276b975bc197d8d9))
* update .gitignore and enhance README with new command descriptions ([8ec97a5](https://github.com/korchasa/flowai/commit/8ec97a5e846b701f2281f0b3bf3fd1a0158f7e66))
* update .gitignore to ignore .vscode ([553c382](https://github.com/korchasa/flowai/commit/553c382ca7bccc677a06bb090e1ef063719fbde3))
* update .gitignore to ignore documents directory ([5a4ee0b](https://github.com/korchasa/flowai/commit/5a4ee0b277047079e8adbfd1568aec1a9acf0a16))
* update flow-cli submodule (PATH docs) ([70671e8](https://github.com/korchasa/flowai/commit/70671e8a28ced0714b03de75ec9b1672bb5c9cdd))
* Update project files and add README.md ([1cb69ba](https://github.com/korchasa/flowai/commit/1cb69baace274ed8c00a131309d265363257540b))
* update repo scaffolding and cleanup ([324ce4e](https://github.com/korchasa/flowai/commit/324ce4e59a416475269a60151340184a93f0d25b))
* update repo URL korchasa/flow → korchasa/flowai ([6b348ac](https://github.com/korchasa/flowai/commit/6b348acb1c1ac10603e671a1075e9cb4d5ae7c15))
* **vscode:** remove .vscode/settings.json ([5fedb82](https://github.com/korchasa/flowai/commit/5fedb82e652d8bedebe20b949679520c79d28e48))


### Tests

* **af-init:** add idempotency benchmark scenario ([f24edaf](https://github.com/korchasa/flowai/commit/f24edaf687c71c41261e6548725fec5661061a63))
* **bench:** add adapt-all benchmark for full primitive adaptation ([c466f6f](https://github.com/korchasa/flowai/commit/c466f6f875174c18a1fd6df760c15b9a27dd60c9))
* **bench:** add af-init benchmarks and fix runner ([fc90452](https://github.com/korchasa/flowai/commit/fc90452b388a2196e71b3866fa64081257ba6fe1))
* **benchmarks:** add auto-docs scenarios and .flowai.yaml config ([2bc7fdb](https://github.com/korchasa/flowai/commit/2bc7fdbf0e038d96e26c7307bcae459346b645d8))
* **cli:** add commands field to FlowConfig fixtures in main_test ([46c43cc](https://github.com/korchasa/flowai/commit/46c43cc5c1b2c306a85dfe15a722185187eff155))
* **flow-review-and-commit:** add suggest-reflect benchmark scenarios ([83b00a9](https://github.com/korchasa/flowai/commit/83b00a9714c013136d23ffa8d846a723686fe37b))


### Code Refactoring

* adapt trace generator to tasks.guru style and colors ([8590369](https://github.com/korchasa/flowai/commit/85903695892c7c1e733e8411da3dd8a4626f1dd8))
* add flowai- prefix to all framework hooks and agents ([ff68b45](https://github.com/korchasa/flowai/commit/ff68b4590a817e4f8a3f5dcaa73acb5b1ec71907))
* **af-commit:** simplify atomic commit rules for logical grouping ([bee11e6](https://github.com/korchasa/flowai/commit/bee11e6a08c86747139e0702e2bd35446e33c275))
* **af-commit:** update commit rules and instructions ([410140e](https://github.com/korchasa/flowai/commit/410140e5238b96a78e89b26c70b2940c93935655))
* **af-plan:** deduplicate planning rules, reference AGENTS.md ([cc5cabd](https://github.com/korchasa/flowai/commit/cc5cabde74de02552bd696e506cd87fd9a70d011))
* **agent:** restrict flowai-skill-adapter to Bash-only tools ([c651385](https://github.com/korchasa/flowai/commit/c651385ab48d982a9fd122b9fcf183125987ce70))
* **agents:** remove explicit model declarations from agent frontmatter ([db909cc](https://github.com/korchasa/flowai/commit/db909ccfd114540f36c57d3425dcf2ac4db2cb47))
* **agents:** restructure to per-IDE subdirs with frontmatter validation ([8684dbb](https://github.com/korchasa/flowai/commit/8684dbb71f71d9d450b8540332fc8da27fd14894))
* **agents:** update flow-skill-executor ([8f15742](https://github.com/korchasa/flowai/commit/8f15742a5d591f657227b6d89794f4da83bd0ade))
* **benchmarks:** expand benchmark coverage and compress docs to reference benchmarks ([2f6cdd0](https://github.com/korchasa/flowai/commit/2f6cdd07a44bbf0947a442fae42459cd4c5e0ce4))
* **benchmarks:** improve judge evidence, fix score calculation, add safety ([4b3b547](https://github.com/korchasa/flowai/commit/4b3b5474c43a6490c27c53b102609ec8b5c7e49c))
* **benchmarks:** migrate to @bench/ import map and clean up checklist types ([824c363](https://github.com/korchasa/flowai/commit/824c3636e27cb211667db77320ad90bb19f16b37))
* **benchmarks:** require agentsTemplateVars, remove legacy agentsMarkdown ([d46ca49](https://github.com/korchasa/flowai/commit/d46ca49ebc94ef322596b4cecf5e0b31ae4f3fde))
* **benchmarks:** split trace.ts into modular architecture ([bf9eb68](https://github.com/korchasa/flowai/commit/bf9eb686ee9f043fdd1bb0c5cb8eba1f1c5eba88))
* **catalog:** remove flow-execute and flow-plan agents ([8162464](https://github.com/korchasa/flowai/commit/8162464265cb46c0ebc6b29263394c345027e10d))
* **catalog:** remove flow-skill-debug-by-playwright ([c2d338d](https://github.com/korchasa/flowai/commit/c2d338dbcc43360e7530e411aef137df21799150))
* **catalog:** update flow-do, flow-engineer-subagent, flow-execute, flow-auto skills ([a8599b5](https://github.com/korchasa/flowai/commit/a8599b5ca9a0d24216a44b767c482571a933f081))
* **catalog:** update flow-init skill and AGENTS template ([e583524](https://github.com/korchasa/flowai/commit/e583524296d121f4d822c91dd1d760b2b5829e43))
* **catalog:** update flow-maintenance and flow-reflect skills ([765eba9](https://github.com/korchasa/flowai/commit/765eba96b3cc223d6818622130c4dfb117715de9))
* **catalog:** update flow-skill guides ([7fd2976](https://github.com/korchasa/flowai/commit/7fd2976ae6dcc11adc20629ab6377923c47ccab1))
* **cli:** extract local sync into standalone deno task ([cf13de9](https://github.com/korchasa/flowai/commit/cf13de94d47a324d537ba12de7032647b6ccb82d))
* co-locate benchmarks with skills (FR-7.1) ([f704102](https://github.com/korchasa/flowai/commit/f704102bd599770b79f23926c009fec19d083f6b))
* **commands:** consolidate planning workflows and enhance GODS framework ([14a4afa](https://github.com/korchasa/flowai/commit/14a4afabaddc66226163d529d529ab208891f0b5))
* **commands:** drop task prefix from command files ([8ca231b](https://github.com/korchasa/flowai/commit/8ca231b9c35c736c3c2a6f705e497aa09b447613))
* **commands:** integrate BED-LLM algorithm details into workflow steps ([e9664e0](https://github.com/korchasa/flowai/commit/e9664e0c464896522e821b1dbd2fe6424b6fce50))
* **commands:** remove AskQuestion tool references ([730f2c4](https://github.com/korchasa/flowai/commit/730f2c4c56b7d56da062bbb2feca6a4499f9e1d9))
* **commands:** remove plan-and-execute command ([4c7b591](https://github.com/korchasa/flowai/commit/4c7b5914569bebf6e3eee4e07479af2fe83020a6))
* **commands:** remove unused command files and update documentation ([7285577](https://github.com/korchasa/flowai/commit/72855774b208b163700dc83e0a81c6924aec4fc2))
* **commands:** rename alpha-task-build-claude-md to task-build-agents-md ([3407e1a](https://github.com/korchasa/flowai/commit/3407e1a8ecb41a38c8c368ed113f5d2732855284))
* **commands:** rename validation checklist to verification ([8e55e48](https://github.com/korchasa/flowai/commit/8e55e4872fd53fec8d7f5bbeec8e7ebe48f1d182))
* **commands:** reorganize investigation and analysis workflows ([7238aab](https://github.com/korchasa/flowai/commit/7238aab0f07ed6db9e50ed4225ffe128746da229))
* **core:** remove flowai-executor agent ([7b133a3](https://github.com/korchasa/flowai/commit/7b133a3ae7366885648a74589f6a91e603a5398a))
* **cursor:** convert GODS rule to how-to guide ([673c88d](https://github.com/korchasa/flowai/commit/673c88d3698c24a5c1574ee8f89846ca53fda824))
* **docs:** remove standalone vision.md, consolidate into AGENTS.md ([c1e2dfc](https://github.com/korchasa/flowai/commit/c1e2dfcaa4fa1124cbf8f99ce26e57a57fff661f))
* **flow-init:** make TDD commands in AGENTS.template generic ([8e9ab34](https://github.com/korchasa/flowai/commit/8e9ab34e089b002acb79faed1c3e99c7b2b8c004))
* **flow-init:** merge analyze/inventory/verify into single script output ([f77ea17](https://github.com/korchasa/flowai/commit/f77ea1723bbc53c8f6700d57210511cef3decda2))
* **flow-init:** replace manifest-driven generation with agent-native approach ([f7f6a07](https://github.com/korchasa/flowai/commit/f7f6a079305407a4eaf618ed6140b3ab897ed4e3))
* **framework:** remove adapted frontmatter field ([a68fd1b](https://github.com/korchasa/flowai/commit/a68fd1bde4b839d33a70663e809f1f0bafcf9d25))
* **framework:** remove flow-skill-ai-skel-ts (moved to ai-skel-ts library) ([fa261d5](https://github.com/korchasa/flowai/commit/fa261d5bb3d233e980da0787454e129e2124b4e1))
* **framework:** split commands from skills into sibling dirs ([9da6089](https://github.com/korchasa/flowai/commit/9da608954a2a7e6a6fdf50dd4268bebbd71b0636))
* **install:** remove shell bootstrap and fix process hang on exit ([8cad430](https://github.com/korchasa/flowai/commit/8cad430f7d8a999c6874f6db0a15a95bd7193288))
* merge flow-cli submodule into monorepo ([eb6d983](https://github.com/korchasa/flowai/commit/eb6d9836023e7e10b837136fa202726e4a34bbe1))
* **pipeline:** add flowai- prefix to all pipeline pack primitives ([84ee35f](https://github.com/korchasa/flowai/commit/84ee35f085855be5973391558ed45777e51d3507))
* **pipeline:** rename .flow/ to .flowai/ and move engineer-pipeline skill ([40fb00f](https://github.com/korchasa/flowai/commit/40fb00fcd2e3cd46bcd11545d4acf333b77d9eb4))
* **pipeline:** rename automation→pipeline pack, inline PM into orchestrator, fix test-fitting in benchmarks ([f30fd9a](https://github.com/korchasa/flowai/commit/f30fd9a1f44fec9ffac3d1f6c9bdab4860e606ff))
* **project:** reorganize file structure into .cursor/ directories ([8b46177](https://github.com/korchasa/flowai/commit/8b46177de97a71f3a7690b2b1174a53837993a24))
* reclassify skill types — engineer→skill, setup→setup-agent ([ff1b347](https://github.com/korchasa/flowai/commit/ff1b347c79f9e6fef07df744478cd2687b034cd5))
* remove flowai-session-init-docs hook and sessionDocs config ([ad526bd](https://github.com/korchasa/flowai/commit/ad526bdececba156230eab2249f4984fc6e481ab))
* remove flowai-session-init-docs hook and sessionDocs config ([0e01977](https://github.com/korchasa/flowai/commit/0e0197786becaa6b84dda0a76b092b0aad8bff72))
* remove lint-on-write and test-before-commit from framework hooks ([487f4dc](https://github.com/korchasa/flowai/commit/487f4dc813066f48fe9e05c45007444bd8a1a279))
* remove lint-on-write and test-before-commit from framework hooks ([2ebe66e](https://github.com/korchasa/flowai/commit/2ebe66e3ce592e21276c1835dda95b1cf789e2d7))
* remove pipeline pack and all references ([1b2004a](https://github.com/korchasa/flowai/commit/1b2004a0bd9cc83a3f381ebcfc64f67d815eeeea))
* remove settings.json to simplify configuration ([f73499b](https://github.com/korchasa/flowai/commit/f73499b0aa7488bf1984f847cdb8d690467a94d0))
* rename af-* prefix to flow-* ([da1e32b](https://github.com/korchasa/flowai/commit/da1e32b2ab7e84a6fba9e470fc5071e9f14058dd))
* rename agents to flow-* convention and update references ([91023e2](https://github.com/korchasa/flowai/commit/91023e2799d3619061e95fd2069fb810c255eb21))
* rename AssistFlow to flowai across the project ([a4ec268](https://github.com/korchasa/flowai/commit/a4ec26892799004667c246b0bf6377a6999ce091))
* rename catalog/ to framework/ ([f6ab187](https://github.com/korchasa/flowai/commit/f6ab1876a070aa6391acaf3433cdf878a2970963))
* rename create-deno-scripts command to create-scripts ([649ccd4](https://github.com/korchasa/flowai/commit/649ccd4f089aa1909cdf5b780a85aa6a5f0e7da5))
* rename Deno skills to follow flow-skill-* convention ([01d8ca8](https://github.com/korchasa/flowai/commit/01d8ca8161ec64998b3a9e517ef309ec078cb0d9))
* rename flow-cli → flowai ([218bdc5](https://github.com/korchasa/flowai/commit/218bdc5f2c21a50b9ea0579a8f7acc622348e1d6))
* rename test files to Deno _test.ts convention ([8cc402f](https://github.com/korchasa/flowai/commit/8cc402f3b73b8f0e0bb1d8e335b03df3e97f2af0))
* rename whiteboards to tasks, flowai-spec to flowai-epic ([64f8f8f](https://github.com/korchasa/flowai/commit/64f8f8f94170f8bbfde2c6740a5577da83d5929a))
* replace flow-skill-configure-strict-typescript with setup-code-style ([7938015](https://github.com/korchasa/flowai/commit/7938015af66ee825781f95bf21dd998f3a1a30f9))
* replace session-start doc reading with per-skill lazy SRS/SDS instructions ([edd64d3](https://github.com/korchasa/flowai/commit/edd64d344f87085626d668db6c9ebefadbfda78f))
* **rules:** migrate .mdc files to directory-based RULE.md structure ([be73683](https://github.com/korchasa/flowai/commit/be73683abbd9aa3a44fab4d251ae35b7d1c4d261))
* **rules:** remove iOS-specific requirements from main-example rule ([b901ab4](https://github.com/korchasa/flowai/commit/b901ab45d0d2137738f88c36a276ca1b3fbcaabf))
* simplify .gitignore by consolidating .claude entries ([a593022](https://github.com/korchasa/flowai/commit/a5930228b147d88ba02f6426cf88259230d50911))
* **skills:** generalize task management tool description ([1754223](https://github.com/korchasa/flowai/commit/17542235b7639056f451f667d6644129b765f9be))
* **skills:** make flowai-init/flowai-update stack-agnostic for command configuration ([abdea22](https://github.com/korchasa/flowai/commit/abdea229adf4b188d566737befc69a3276271ae4))
* **skills:** remove flow-do and flow-execute, superseded by AGENTS.md rules ([c8fde03](https://github.com/korchasa/flowai/commit/c8fde033a67f5b1f6e01abdd5c25587e6481bfd5))
* **skills:** remove obsolete flow-auto and flow-convert-cursor-to-claude skills ([d55f608](https://github.com/korchasa/flowai/commit/d55f60894401c769e8074efb59a5e99358232de3))
* **skills:** rename flow-skill-manage-github-tickets-by-mcp → flow-skill-manage-github-tickets ([54553c3](https://github.com/korchasa/flowai/commit/54553c319dd430bcb5e992cfcf1cdbe01b56489d))
* **skills:** rename flow-skill-playwright-cli → flow-skill-browser-automation ([8e2ba57](https://github.com/korchasa/flowai/commit/8e2ba5792e3e1c5fdbb75fd63606ea8ce863b4a2))
* streamline task-create-command.md for clarity and structure ([c806078](https://github.com/korchasa/flowai/commit/c806078f49f42ffaf2d67afb95c3c2b1af53d62a))
* **task-link:** create per-item symlinks from .dev/ and framework/ into IDE dirs ([b3e7c66](https://github.com/korchasa/flowai/commit/b3e7c66981fcb860512702b422eabdf243f2e8a0))
* update do command steps for clarity and verification ([cf48c4c](https://github.com/korchasa/flowai/commit/cf48c4c3bb2edf29a62a6cc7b20e34e42ca2a914))
* update fix attempt rules to use 5-why analysis ([7ce1578](https://github.com/korchasa/flowai/commit/7ce15785f937abc39c87f6406ac4f0a1ebe36d8a))


### Documentation

* add benchmark test-fitting and static mocks rules, clarify cross-pack ref checker ([cb965fa](https://github.com/korchasa/flowai/commit/cb965fa2333152d6df1f28dc293678d28b7bf83e))
* add CODE STYLE RULES for Go (Golang) ([e2f806d](https://github.com/korchasa/flowai/commit/e2f806df97fa9aa3c2992deec578b68d4cae44db))
* add code-style-typescript-deno.mdc with TS strict rules and Deno import guidance ([950352c](https://github.com/korchasa/flowai/commit/950352cdb1bf8b5c19a97f2177d1c56983695047))
* add deno-cli and deno-deploy to skill coverage matrix ([acd09fb](https://github.com/korchasa/flowai/commit/acd09fb1badc6734e412a7f56b7f45ecd1b5919b))
* add descriptions to command files for clarity and guidance ([89beca2](https://github.com/korchasa/flowai/commit/89beca27671472bfdbc3fe5a05e50cb22e89eec6))
* add flow-review-and-commit command and FR-18/FR-19 requirements ([60fb47b](https://github.com/korchasa/flowai/commit/60fb47bbf0531af7810516ad1c982f438abd340e))
* add guidelines for writing Product Requirements Documents (PRD) ([3548cf0](https://github.com/korchasa/flowai/commit/3548cf0858d667c6e07bf95c70ec5e3e7750c4d4))
* add IDE comparison and research documents ([dfa1821](https://github.com/korchasa/flowai/commit/dfa18214d9f8843e3e09f5141928d50e09445da8))
* add JSDoc to benchmark lib, rewrite scripts/AGENTS.md, clean up duplicates ([baf950e](https://github.com/korchasa/flowai/commit/baf950ee9546d07e45c4238146fa1cdb2d3c7411))
* add local check requirement for CI/CD edits ([49e3aa2](https://github.com/korchasa/flowai/commit/49e3aa27a7050876fba20efb512b99b976b59452))
* add logic-focused testing rule to AGENTS.md and template ([a7c8c16](https://github.com/korchasa/flowai/commit/a7c8c1657bedc7445a2ba1a150d736a60bb05902))
* add maintenance report to whiteboard ([7b0473d](https://github.com/korchasa/flowai/commit/7b0473dde820fb3f55982ead3f000d86ab185b35))
* add PoC rules and update task-answer command ([66faf13](https://github.com/korchasa/flowai/commit/66faf13e683d99fe9c17352076f7961285957162))
* add Product Vision Document creation command and guidelines ([3bb9386](https://github.com/korchasa/flowai/commit/3bb93865188bc512be250b00f3d11d810486ff3c))
* add Reference-First planning rule to AGENTS.md ([4172a53](https://github.com/korchasa/flowai/commit/4172a5392b97b29836e93890ea2a38c1d91671e8))
* add task planning and Q&A session guidelines ([e8f8c61](https://github.com/korchasa/flowai/commit/e8f8c612b1a96a8f1db88616fac2777696965807))
* add task-create-rule.md for Cursor IDE rule development ([3d02338](https://github.com/korchasa/flowai/commit/3d02338019a8f580f03b120b5796647c913d8a35))
* add task-write-skill.md for IDE Skill file creation ([8c7229a](https://github.com/korchasa/flowai/commit/8c7229a4a84c7a7a78fac7b0a72d4204205b48cb))
* **af-do:** clarify skill overview description ([4ec5488](https://github.com/korchasa/flowai/commit/4ec5488cc5c08d0aff1d1e6ce7890ed42beac30e))
* **AGENTS.md:** add TypeScript LSP plugin caveat for export ordering ([6551b41](https://github.com/korchasa/flowai/commit/6551b41af375670bc5dd35427b875035756d0c6b))
* **agents:** clarify TDD RED step scope ([df881c4](https://github.com/korchasa/flowai/commit/df881c4bd82fcd6140c84c87719f7ba8a19321fb))
* **agents:** reformulate session-start doc reading rule ([5b21688](https://github.com/korchasa/flowai/commit/5b21688e38296628b8b40d279d1c5b0bbf5ac54d))
* **agents:** update whiteboard references to per-session whiteboards directory ([d39e48c](https://github.com/korchasa/flowai/commit/d39e48c1f81bb8a862e8a907f9816839faaf450e))
* allow Russian in whiteboard.md ([8bde511](https://github.com/korchasa/flowai/commit/8bde511d10728ff15b72e150a59976ee2bfefc15))
* **bench:** enhance README with Docker isolation details and improved benchmark execution instructions ([be05f93](https://github.com/korchasa/flowai/commit/be05f937e77aa9a5e9983c68561d357e3b76b848))
* clarify documentation language requirements in RULE.md ([11520d5](https://github.com/korchasa/flowai/commit/11520d57412fe4ab5522a94605940aea7bbd05a7))
* clarify GIT_PAGER usage in task-commit.md ([f260fbf](https://github.com/korchasa/flowai/commit/f260fbfa73dd8c2bcbc01c065b6560feadcb3948))
* clean whiteboard — only remaining TODO items ([a97a033](https://github.com/korchasa/flowai/commit/a97a033c53867bb383a674ea683086280339a226))
* cleanup docs and tighten commit workflow guidelines ([33e1305](https://github.com/korchasa/flowai/commit/33e13057b104524068b44bd14a962daae87cb9ea))
* clear whiteboard after session ([cfd1531](https://github.com/korchasa/flowai/commit/cfd153154a3f6887f3c33f5a92e448e372423dae))
* **commands:** clarify commit and planning workflows ([7c1b725](https://github.com/korchasa/flowai/commit/7c1b725e86e111ab1fe582c7db2c3aa27bb2eb61))
* **commands:** sync task plan and do checklist ([2a5ff04](https://github.com/korchasa/flowai/commit/2a5ff04f215ff095507b76701e5a892df8a766c4))
* **cursor-desktop-guide:** add readonly field to subagent frontmatter schema ([8236012](https://github.com/korchasa/flowai/commit/8236012de0c2e81670710a3aae28445eea41e9cd))
* **cursor:** add task workflow docs and code style guidelines; remove legacy rules file ([217a4b1](https://github.com/korchasa/flowai/commit/217a4b1029da30eb92da10c5ce54254698d33ae2))
* delete CLAUDE.md ([0f4af28](https://github.com/korchasa/flowai/commit/0f4af283041a32cdbd7d96837a8f8256b22b13a8))
* enhance ides-difference documentation with dedicated AI ignore files and migration options for Claude Code ([3bf995e](https://github.com/korchasa/flowai/commit/3bf995e107c1e94ad97e00a1dd0a120d0634fb09))
* enhance README and AGENTS.md with developer workflow and agent reference ([b8b2333](https://github.com/korchasa/flowai/commit/b8b23338c44223623a1e4ad8ba43af5fbaf3a448))
* enhance README with comprehensive component lists and fixes ([231f8dc](https://github.com/korchasa/flowai/commit/231f8dcad37590d3ac52a86818e05de7dcd2f85b))
* enhance task planning guidelines in task-plan-with-qa.md ([2e01804](https://github.com/korchasa/flowai/commit/2e01804ae23c5f85c1764b35abecdd66875098da))
* enhance task-execute.md for improved clarity and consistency ([c5ef2ab](https://github.com/korchasa/flowai/commit/c5ef2ab06e207c05d49a15593e5d053c75159f72))
* expand documentation philosophy in README and update SRS ([1fbd6f9](https://github.com/korchasa/flowai/commit/1fbd6f994d705127bcb12d5ef42f33422ddb376b))
* expand GIT_PAGER examples in RULE.md ([e0ce7f5](https://github.com/korchasa/flowai/commit/e0ce7f5c98d439bccd650700f37652eb3e2de6c1))
* expand IDE hooks comparison and add contributor dev setup to README ([6794600](https://github.com/korchasa/flowai/commit/67946003e46c2af679417c2b2d87d06b20c87448))
* **framework:** add automation pack to AGENTS.md packs list ([58ba3fe](https://github.com/korchasa/flowai/commit/58ba3fec6c95f2abde645a61926d5b9d9ea9ebc0))
* **ides:** add session/conversation history storage comparison ([1930a92](https://github.com/korchasa/flowai/commit/1930a92110e7200d214b3218f04d8fd7f5a1de2c))
* **maintenance:** fix typo in todo_write tool name ([ca64313](https://github.com/korchasa/flowai/commit/ca64313dfae1f50a09737dac18b71247b8ede4bb))
* **maintenance:** remove explicit whiteboard.md filename references ([3296c6a](https://github.com/korchasa/flowai/commit/3296c6abb56fc6b73c9c392ef321acf4e8e0cc15))
* mark af-reflect as benchmarked in SRS ([0fa6b03](https://github.com/korchasa/flowai/commit/0fa6b03ad50890107e236e599ba4bacc475e294f))
* mark FR-14/15/16 criteria as done with evidence, clean up settings.json ([a7d60f4](https://github.com/korchasa/flowai/commit/a7d60f4ca3d83e89680dea72555414b38664e9b3))
* merge RND control primitives data into ides-difference.md and remove source ([b3c4960](https://github.com/korchasa/flowai/commit/b3c49601fba9da7605845d17d3a96a1ebac0e355))
* overhaul prompt engineering guides for instant and reasoning models ([a964437](https://github.com/korchasa/flowai/commit/a96443724975ecc646754372b8b8ce6fed8d6728))
* **readme:** simplify README description to refer to Cursor rules ([9bcb414](https://github.com/korchasa/flowai/commit/9bcb4146569de680d4fdb8e0a0a86ed6460c28f1))
* refine control primitives comparison documentation ([52025d5](https://github.com/korchasa/flowai/commit/52025d5615a7c4fe7fb644ffbf38194f6c94c1b8))
* refine task planning guidelines in task-plan-with-qa.md ([cc20c10](https://github.com/korchasa/flowai/commit/cc20c10fce285e6d029d04910db02ccb8a043e81))
* refresh IDE differences with footnotes and new sections ([a3dcb29](https://github.com/korchasa/flowai/commit/a3dcb2936eb493e8c9704f5ec35f49b187db7d10))
* reinforce GIT_PAGER usage in RULE.md ([62b134d](https://github.com/korchasa/flowai/commit/62b134d53dcf0db182f3d1c145e57d48f7c7842f))
* remove duplicate build-in-ide-tools.md (data already in ides-difference.md) ([3c2b305](https://github.com/korchasa/flowai/commit/3c2b305d1fbf804f3fff5d762acc403fdcf3ba4b))
* remove interactive clarification requirement and AskQuestion tool references ([0c3acf1](https://github.com/korchasa/flowai/commit/0c3acf11bbfc9987a7a92655cc9e175435cff805))
* remove obsolete RnD documents ([10f68e2](https://github.com/korchasa/flowai/commit/10f68e238b090eede02dba3754a8e883c14d75ef))
* remove outdated task planning guidelines from task-plan-with-qa.md ([3c89134](https://github.com/korchasa/flowai/commit/3c89134477f73086425b9d7b9b17d5fbc1202783))
* remove Russian language requirement from howto-write-in-informational-style and adjust task-review guidance to drop language constraint and revise negative-aspects wording ([45495aa](https://github.com/korchasa/flowai/commit/45495aa12ca575df3d60ca818d3be7f0ad960b2a))
* rename "Steps" section to "Todo List" in all command docs ([905b24d](https://github.com/korchasa/flowai/commit/905b24d6cae20a217c10893b32f65f7b906ad2ec))
* rename FR IDs from numeric to mnemonic format across codebase ([59251b6](https://github.com/korchasa/flowai/commit/59251b6c7bdc2c45507b185aac8f1620b2cb5dab))
* rename FR IDs from numeric to mnemonic format across codebase ([3ee77c7](https://github.com/korchasa/flowai/commit/3ee77c7be386c6b3db3f00c5fa61ea166c4fbd51))
* reorganize R&D documents and add new research notes ([3caad71](https://github.com/korchasa/flowai/commit/3caad71727ddb078fa4767acf25adba0481a863f))
* **requirements:** add FR-8 af-init, update FR-3/FR-6 status ([d16a22a](https://github.com/korchasa/flowai/commit/d16a22a0dc518bc4a1f8ec0b71c7622ac33f6081))
* **requirements:** mark FR-20.1–FR-20.11 as completed with evidence ([43048b2](https://github.com/korchasa/flowai/commit/43048b2a1d45e5f8f686c51bcd8090b4469c8085))
* resolve 7 contradictions across SRS, SDS, and AGENTS.md ([02b2116](https://github.com/korchasa/flowai/commit/02b2116dcc929da8850c897d381fc64e04e64d02))
* revise task-create-command documentation for clarity and structure ([82d1653](https://github.com/korchasa/flowai/commit/82d1653349d19d991031a16ac45c113bfc96b2ee))
* rewrite README with Assisted Engineering paradigm and multi-IDE focus ([54c9fcf](https://github.com/korchasa/flowai/commit/54c9fcf595bda4875eee701e24b9f2df9c8275ef))
* **rnd:** add Claude Code CLI feature analysis ([d510616](https://github.com/korchasa/flowai/commit/d5106165d5eb4f21a57233c5dfbb2feb3948bf1e))
* **rnd:** add Cursor subagent path to Custom Agents comparison ([7c795de](https://github.com/korchasa/flowai/commit/7c795debc928e06ad0b68e72601fa34ac45f3e13))
* **rnd:** add Hyperagents paper practical conclusions with evidence ([d7b9325](https://github.com/korchasa/flowai/commit/d7b93252d96b446a04537d14bf84eed74fdd104c))
* **rnd:** add superpowers plugin analysis ([2cbe489](https://github.com/korchasa/flowai/commit/2cbe48944e286fee7553889a972de01484c10a6a))
* **rnd:** drop outdated rnd notes ([3039037](https://github.com/korchasa/flowai/commit/3039037083202fd8c7cadb547e619a5b91e101f0))
* simplify CODE STYLE RULES for TypeScript ([c21dcc7](https://github.com/korchasa/flowai/commit/c21dcc7b1f45d4d75e6e0715be7e6c09b79281b1))
* **spec:** add draft spec for skill versioning feature ([24c3100](https://github.com/korchasa/flowai/commit/24c3100666e5632038447000eae1548885164169))
* **spec:** add skill versioning specification ([7996942](https://github.com/korchasa/flowai/commit/7996942e6069bafcf89d20db4aacec7c4d6d5f06))
* standardize Key Principles bullets in README with renamed categories (Stages, Rules, Documentation, Project Maintenance, Howto) ([e5405a6](https://github.com/korchasa/flowai/commit/e5405a6a9a83891558347075eaff0e80b4675ac3))
* sync documentation with current command set and workflows ([892eb45](https://github.com/korchasa/flowai/commit/892eb45e53772b52843e9698b404ba58a8bb1d3e))
* sync documentation with new commands ([0c0d4c7](https://github.com/korchasa/flowai/commit/0c0d4c76c6907a6fd8b95afbc53c96b2eb9b620a))
* **task-build-claude-md:** add manual execution restrictions and checklist to CLAUDE.md build guidance ([22b3db2](https://github.com/korchasa/flowai/commit/22b3db283d42c178ce383ba1d56ec33a211fbd37))
* **task-plan:** improve task planning workflow ([034f6e5](https://github.com/korchasa/flowai/commit/034f6e5cb812e51a1b80f36a00b35b10ccade8f8))
* update AGENTS.md generation instructions and checklist ([6b77f2f](https://github.com/korchasa/flowai/commit/6b77f2f3d7520d40441805474a4c0d25057bf366))
* update AGENTS.md with planning rules and dev commands ([b0fff37](https://github.com/korchasa/flowai/commit/b0fff37995b485e9f935f86b89498194cedec9f9))
* update available skills and commands in README ([39d7688](https://github.com/korchasa/flowai/commit/39d7688c9920cb8d9e81cabbb2587c1edc6335cc))
* update command list and count in project documentation ([4c4991d](https://github.com/korchasa/flowai/commit/4c4991dccb4890a23fef27b98453196215b81ec6))
* update command listings and remove references to non-existent run.ts ([0208b38](https://github.com/korchasa/flowai/commit/0208b38fb6e9772231b48deb566eafa5ed019f5b))
* update command references in design and README ([ce3597c](https://github.com/korchasa/flowai/commit/ce3597cebcc02aa0009dbc50c6614f92e8ccfa59))
* update control primitives comparison for cursor rules ([e0087fb](https://github.com/korchasa/flowai/commit/e0087fb25d9871b3c4455717e150d73e122e5b1e))
* update documentation guidelines in RULE.md ([81ec4b4](https://github.com/korchasa/flowai/commit/81ec4b4f95440231dfbfd2469c3e1a896db97f71))
* update FR-8, FR-10.8, FR-15.3, FR-16.3 statuses based on implementation audit ([9a16bda](https://github.com/korchasa/flowai/commit/9a16bda55a181b16a0d6b61f9b1bdf61a28249e4))
* update guide counts in requirements and design ([ce49029](https://github.com/korchasa/flowai/commit/ce49029722eb89d85d2674ba5b6d8ae1a43826cf))
* update IDE comparison — add plugin systems, remove Codex/Antigravity ([e395cdf](https://github.com/korchasa/flowai/commit/e395cdff5857fd93e30c40a57aab67a8289719ff))
* update IDE differences with Cursor Agent CLI findings and Claude Code details ([52400e0](https://github.com/korchasa/flowai/commit/52400e0e104a4a964acb3465fc83da1d9bf03d7e))
* update ides-difference and whiteboard ([f1d7e4d](https://github.com/korchasa/flowai/commit/f1d7e4d95587cd92373338eb5f0aa0048d090624))
* update planning commands and related documentation ([b53989c](https://github.com/korchasa/flowai/commit/b53989c3411c1ac6b4b75151bee7a5ecee2d6cf9))
* update project rules and readme ([dec2feb](https://github.com/korchasa/flowai/commit/dec2feb6fa47ec05bd715304a88ec8cc791abc83))
* update README and requirements for post-0.3.2 changes ([a757823](https://github.com/korchasa/flowai/commit/a757823323d6ced644379f93382776ef0085ef4a))
* update README for monorepo structure ([0c42c67](https://github.com/korchasa/flowai/commit/0c42c67fb96a095d3e65eb9f18db46ec8a413aee))
* update README to reflect pack system, add to doc hierarchy ([a9b3978](https://github.com/korchasa/flowai/commit/a9b3978891a0d62c24bb3f8c0cae9d42268365d0))
* update RULE.md to allow user language for notes ([5f9064b](https://github.com/korchasa/flowai/commit/5f9064b0e1618e054e5ed98d98a7477d76cd785c))
* update RULE.md to enforce GIT_PAGER usage ([2a8a563](https://github.com/korchasa/flowai/commit/2a8a563315da9271a93ce113b03fd2e627672ac2))
* update SDS with traceability model and agent name corrections ([16b8307](https://github.com/korchasa/flowai/commit/16b8307b71a283013a4c89530e2218d827225e63))
* update SDS with traceability model and agent name corrections ([f80fad1](https://github.com/korchasa/flowai/commit/f80fad1455e294575fbb31ca8bcaa154977241e4))
* update SRS and SDS for af-init and dev commands configuration ([82e31fc](https://github.com/korchasa/flowai/commit/82e31fc2c8d7901bc609ad13c56378112a14a977))
* update SRS format with requirement numbering and acceptance criteria structure ([443f92a](https://github.com/korchasa/flowai/commit/443f92aa5389e5b49954f13af60852f840e561a6))
* update SRS/SDS and add product vision ([b464e81](https://github.com/korchasa/flowai/commit/b464e81f9be6e52c8aa19ee2fa50b553ac5f9917))
* update task planning guidelines in task-plan.md ([c7b7772](https://github.com/korchasa/flowai/commit/c7b7772554426e5b79d10eb5b5909ddddd636614))
* update task-answer documentation for clarity and response handling ([0f63f49](https://github.com/korchasa/flowai/commit/0f63f49555c60ca4a5872d3c85f6a90a06762b24))
* update task-check-analyze and task-generate-agents command documentation ([ed35c23](https://github.com/korchasa/flowai/commit/ed35c236fd621cadd657dc0c825dde66fa36771a))
* update task-commit.md to enforce GIT_PAGER usage ([3684c1f](https://github.com/korchasa/flowai/commit/3684c1f921edad9f99e27bdbb0a4b5c2d5f4fa34))
* update task-execute.md to clarify documentation requirements ([76a5171](https://github.com/korchasa/flowai/commit/76a51713399f7ff54aca5af5db1c3c411a8686da))
* update TS strict code style rules to emphasize pure functions and immutability ([18f5710](https://github.com/korchasa/flowai/commit/18f57108fa80f2050512a299d67a176c6e463d1a))
* update whiteboard — ai-skel-ts removed from framework ([4a87a0f](https://github.com/korchasa/flowai/commit/4a87a0ff887e7d3c444586645ede21c909ea97c8))
* update whiteboard — P4 resolved ([c90b4d1](https://github.com/korchasa/flowai/commit/c90b4d17b67e6fc0608b8c44b805e5bdd4c85156))
* update whiteboard — P5 resolved ([2fca5ca](https://github.com/korchasa/flowai/commit/2fca5caaaaac8994ffbb0559b62b0ca09183740a))
* update whiteboard — P6 partially resolved ([4746643](https://github.com/korchasa/flowai/commit/474664321ea3d43454a04d63aaeb01362afe19f4))
* update whiteboard with deep research skill redesign plan ([d08fa20](https://github.com/korchasa/flowai/commit/d08fa200edc7ccb9165085721af5042e65eb089d))
* update whiteboard with packs plan, add plugin bundles comparison, remove stale spec ([bac6946](https://github.com/korchasa/flowai/commit/bac69460256f5c785138060af351c56d461752cd))
* **versioning:** add draft spec for per-skill semantic versioning ([4f95fe7](https://github.com/korchasa/flowai/commit/4f95fe76bfb9817c09aae77d5d7d6d6b76f0f038))

### [0.4.20](https://github.com/korchasa/flowai/compare/v0.4.19...v0.4.20) (2026-04-09)


### Features

* **cli:** add migrate subcommand for one-way IDE primitives migration ([219b24a](https://github.com/korchasa/flowai/commit/219b24ad3843dbd016046474b44bb9c50cccdd94))

### [0.4.19](https://github.com/korchasa/flowai/compare/v0.4.18...v0.4.19) (2026-04-08)


### Features

* **skills:** add instruction coherence and tooling relevance checks to flowai-maintenance ([5d66f8a](https://github.com/korchasa/flowai/commit/5d66f8ac3d0c6542de8aad66a9976546c4763c0b))
* **skills:** add pre-flight project check to flowai-review ([9820c3c](https://github.com/korchasa/flowai/commit/9820c3c29b755d16f578d0be960277ab92df2a52))


### Bug Fixes

* **bench:** correct checklist items in flowai-update benchmarks ([c33f73a](https://github.com/korchasa/flowai/commit/c33f73ab400d8f3a4229b0f3aaec9aa47ec2563d))


### Chores

* **framework:** update flowai framework to 0.4.18 ([7af3b2f](https://github.com/korchasa/flowai/commit/7af3b2f6b742da38c9be2bba8d93deed68098a03))

### [0.4.18](https://github.com/korchasa/flowai/compare/v0.4.17...v0.4.18) (2026-04-08)


### Features

* **bench:** add pack-level AGENTS.md rules benchmarks and relocate templates ([eeb599d](https://github.com/korchasa/flowai/commit/eeb599d1e550da4dc8112be4dff940573775b9fc))
* **cli:** decouple AGENTS.md templates from flowai-init scaffolds ([905ca97](https://github.com/korchasa/flowai/commit/905ca97508cea7e93de5cf748fe32e318e5eb297))
* **cli:** sync core assets to IDE config dirs ([06a8aba](https://github.com/korchasa/flowai/commit/06a8abac0b2b748ae3018c6f0d45552a7bc9d944))
* **traceability:** add FR-* code-to-SRS traceability with verification script ([9a45172](https://github.com/korchasa/flowai/commit/9a45172e11c132fa4a7601b27c21e6697c860176))
* **traceability:** add FR-* code-to-SRS traceability with verification script ([5a6466e](https://github.com/korchasa/flowai/commit/5a6466e2342cb9af0242a9c1a28070bc2db88cfa))


### Bug Fixes

* **config:** remove source reference from .flowai.yaml ([c74dd95](https://github.com/korchasa/flowai/commit/c74dd9534270515cdc5054b28841f53e277ec844))
* **fmt:** format benchmark file that broke CI ([224a4a7](https://github.com/korchasa/flowai/commit/224a4a71c4cc13779177d4a19c0b000cb0f676bb))
* **skill:** make asset artifact verification unconditional in flowai-update ([b1b6817](https://github.com/korchasa/flowai/commit/b1b68177a389f223f11e5cf7c91671d65d0c0a18))


### Documentation

* rename FR IDs from numeric to mnemonic format across codebase ([59251b6](https://github.com/korchasa/flowai/commit/59251b6c7bdc2c45507b185aac8f1620b2cb5dab))
* rename FR IDs from numeric to mnemonic format across codebase ([3ee77c7](https://github.com/korchasa/flowai/commit/3ee77c7be386c6b3db3f00c5fa61ea166c4fbd51))
* update SDS with traceability model and agent name corrections ([16b8307](https://github.com/korchasa/flowai/commit/16b8307b71a283013a4c89530e2218d827225e63))
* update SDS with traceability model and agent name corrections ([f80fad1](https://github.com/korchasa/flowai/commit/f80fad1455e294575fbb31ca8bcaa154977241e4))


### Chores

* configure sessionDocs for session-init-docs hook ([b8ef50f](https://github.com/korchasa/flowai/commit/b8ef50fa584fb462b806159db1408ddc82b354e8))
* configure sessionDocs for session-init-docs hook ([6796908](https://github.com/korchasa/flowai/commit/6796908beb3b1de9c015c1b4f50b7a9c759213d2))
* **framework:** update flowai framework ([a5ab3d6](https://github.com/korchasa/flowai/commit/a5ab3d6f15859a6bb275fa0ba7429aeb42253066))


### Code Refactoring

* remove flowai-session-init-docs hook and sessionDocs config ([ad526bd](https://github.com/korchasa/flowai/commit/ad526bdececba156230eab2249f4984fc6e481ab))
* remove lint-on-write and test-before-commit from framework hooks ([487f4dc](https://github.com/korchasa/flowai/commit/487f4dc813066f48fe9e05c45007444bd8a1a279))
* remove lint-on-write and test-before-commit from framework hooks ([2ebe66e](https://github.com/korchasa/flowai/commit/2ebe66e3ce592e21276c1835dda95b1cf789e2d7))
* remove settings.json to simplify configuration ([f73499b](https://github.com/korchasa/flowai/commit/f73499b0aa7488bf1984f847cdb8d690467a94d0))
* replace session-start doc reading with per-skill lazy SRS/SDS instructions ([edd64d3](https://github.com/korchasa/flowai/commit/edd64d344f87085626d668db6c9ebefadbfda78f))
* simplify .gitignore by consolidating .claude entries ([a593022](https://github.com/korchasa/flowai/commit/a5930228b147d88ba02f6426cf88259230d50911))


### Styles

* **cli:** fix formatting after merge conflict resolution ([ed79a16](https://github.com/korchasa/flowai/commit/ed79a16e90b596b4893e81165ebc2d5d5f91877b))

### [0.4.17](https://github.com/korchasa/flowai/compare/v0.4.16...v0.4.17) (2026-04-08)


### Code Refactoring

* remove flowai-session-init-docs hook and sessionDocs config ([0e01977](https://github.com/korchasa/flowai/commit/0e0197786becaa6b84dda0a76b092b0aad8bff72))

### [0.4.16](https://github.com/korchasa/flowai/compare/v0.4.15...v0.4.16) (2026-04-07)


### Features

* **cli:** add source override for installing from git branch or local path ([ad80930](https://github.com/korchasa/flowai/commit/ad80930ca92218b7d970cae2b7d5a82e8e632564))


### Documentation

* update SRS format with requirement numbering and acceptance criteria structure ([443f92a](https://github.com/korchasa/flowai/commit/443f92aa5389e5b49954f13af60852f840e561a6))

### [0.4.15](https://github.com/korchasa/flowai/compare/v0.4.14...v0.4.15) (2026-04-05)


### Features

* extend frontmatter for skills and agents with model tiers ([c06eea6](https://github.com/korchasa/flowai/commit/c06eea6f6e1d83bb6bdb7a2acfe8adac5356befa))
* **hooks:** add flowai-session-init-docs SessionStart hook ([bb89fdd](https://github.com/korchasa/flowai/commit/bb89fdd3677472114563e149849df684a6ad443a))


### Agent Changes

* **commit-review:** separate responsibilities between review and commit, add whiteboard cleanup ([c79d0bc](https://github.com/korchasa/flowai/commit/c79d0bc2ed018ff033705b31afdca9894e2f0089))


### Documentation

* update IDE differences with Cursor Agent CLI findings and Claude Code details ([52400e0](https://github.com/korchasa/flowai/commit/52400e0e104a4a964acb3465fc83da1d9bf03d7e))


### Chores

* add session-init-docs hook config, format memory files ([2bd090c](https://github.com/korchasa/flowai/commit/2bd090cd67a1e490d949877b2504cadae0810e74))

### [0.4.14](https://github.com/korchasa/flowai/compare/v0.4.13...v0.4.14) (2026-04-04)


### Features

* **cli:** add `flowai loop` command for non-interactive Claude Code execution ([913a731](https://github.com/korchasa/flowai/commit/913a7317fb07d04fccbfa3bebb9b5230773e564e))
* **engineer-rule:** update Claude Code rule semantics based on experimental verification ([44986cf](https://github.com/korchasa/flowai/commit/44986cf377f7f86dee11959391c01c2327a2d0ea))


### Styles

* reformat HTML assets for current Deno fmt rules ([d70d0e4](https://github.com/korchasa/flowai/commit/d70d0e4e422408f24a4391afcc26bdad81e5a17c))


### Documentation

* add Reference-First planning rule to AGENTS.md ([4172a53](https://github.com/korchasa/flowai/commit/4172a5392b97b29836e93890ea2a38c1d91671e8))


### Code Refactoring

* remove pipeline pack and all references ([1b2004a](https://github.com/korchasa/flowai/commit/1b2004a0bd9cc83a3f381ebcfc64f67d815eeeea))


### Build System

* **ci:** pin Deno to 2.7.11 to fix fmt mismatch ([0eca993](https://github.com/korchasa/flowai/commit/0eca993a707172175266d8be8a4cfbe93380145b))

### [0.4.13](https://github.com/korchasa/flowai/compare/v0.4.12...v0.4.13) (2026-04-03)


### Chores

* gitignore pipeline runs and update flowai config ([48807b4](https://github.com/korchasa/flowai/commit/48807b443b677d1daf43ee00d25d7e766e6f19b0))
* remove .flowai/runs/ from tracking ([02aa0d2](https://github.com/korchasa/flowai/commit/02aa0d261eb9314560ee54dcdd6f235cc4f71f17))


### Styles

* reformat HTML assets for Deno 2.7.11 fmt rules ([58aec09](https://github.com/korchasa/flowai/commit/58aec0920bbf386f6f381c04df3446a0ac54de7e))


### Build System

* **ci:** pin Deno to 2.7.4 and revert HTML formatting ([1295040](https://github.com/korchasa/flowai/commit/1295040d67a543d8bafc0cdce43a5fdd69edd750))
* **ci:** pin Deno version to 2.7.11 ([1cee3d3](https://github.com/korchasa/flowai/commit/1cee3d3de6b7a5615b8710d04dfe43a196520b0c))

### [0.4.12](https://github.com/korchasa/flowai/compare/v0.4.11...v0.4.12) (2026-04-03)


### Features

* **pipeline:** add compact SDLC pipeline with Design and Review agents ([f2eb799](https://github.com/korchasa/flowai/commit/f2eb799f998f82dbd7e36a6a405095b272244629))

### [0.4.11](https://github.com/korchasa/flowai/compare/v0.4.9...v0.4.11) (2026-04-03)


### Features

* **devcontainer:** add gh CLI auth and git credential helper to setup-container.sh ([3bd9387](https://github.com/korchasa/flowai/commit/3bd93879597115155278473158b555388ecf9378))


### Bug Fixes

* **ci:** resolve non-existent tag in release notes generation ([2536259](https://github.com/korchasa/flowai/commit/2536259d8112defb6a2082ee66c318e4cdb4991a))
* **devcontainer:** fix OAuth auth, volume ownership, and error masking in templates ([941000a](https://github.com/korchasa/flowai/commit/941000ac960f7707777ab35313fcabe4b2b55fa0))


### Build System

* **ci:** add custom release notes generation from conventional commits ([fac8e38](https://github.com/korchasa/flowai/commit/fac8e38ff9ea519160621ce0f0db2f0afe96afe5))


### Code Refactoring

* **pipeline:** rename .flow/ to .flowai/ and move engineer-pipeline skill ([40fb00f](https://github.com/korchasa/flowai/commit/40fb00fcd2e3cd46bcd11545d4acf333b77d9eb4))


### Chores

* **release:** 0.4.10 ([1c93bd3](https://github.com/korchasa/flowai/commit/1c93bd3222034ef079577c4de972d5c5894293a9))

### [0.4.10](https://github.com/korchasa/flowai/compare/v0.4.9...v0.4.10) (2026-04-03)


### Features

* **devcontainer:** add gh CLI auth and git credential helper to setup-container.sh ([3bd9387](https://github.com/korchasa/flowai/commit/3bd93879597115155278473158b555388ecf9378))


### Bug Fixes

* **devcontainer:** fix OAuth auth, volume ownership, and error masking in templates ([941000a](https://github.com/korchasa/flowai/commit/941000ac960f7707777ab35313fcabe4b2b55fa0))


### Build System

* **ci:** add custom release notes generation from conventional commits ([fac8e38](https://github.com/korchasa/flowai/commit/fac8e38ff9ea519160621ce0f0db2f0afe96afe5))


### Code Refactoring

* **pipeline:** rename .flow/ to .flowai/ and move engineer-pipeline skill ([40fb00f](https://github.com/korchasa/flowai/commit/40fb00fcd2e3cd46bcd11545d4acf333b77d9eb4))

### [0.4.9](https://github.com/korchasa/flowai/compare/v0.4.8...v0.4.9) (2026-04-01)


### Features

* **cli:** add --local sync mode; stop tracking .claude/ in git ([705c0d0](https://github.com/korchasa/flowai/commit/705c0d022b94aef2a1389ac9b7b7b29a1e089b77))


### Agent Changes

* **core:** add dynamic doc discovery, whiteboard context, and parallel delegation benchmarks ([54656b6](https://github.com/korchasa/flowai/commit/54656b6b0042171ef90efcb764af5b778468fed6))
* **flowai-commit:** add missing CLAUDE.md symlink in dynamic-doc-list fixture ([6271040](https://github.com/korchasa/flowai/commit/6271040a6de00d49a00d55ce9ee448dce0d8f04c))

### [0.4.8](https://github.com/korchasa/flowai/compare/v0.4.7...v0.4.8) (2026-04-01)


### Features

* **checks:** add naming prefix validator (NP-1: all primitives must use flowai- prefix) ([d326727](https://github.com/korchasa/flowai/commit/d326727e3aff2beddb7f6d21e546b7b10e136b06))
* **cli,update:** complete sync output for all primitive actions + frontmatter validation ([7dbcb5b](https://github.com/korchasa/flowai/commit/7dbcb5be1b5169da50e7e17be93f2a42aa1ca97d))
* **core:** add flowai-reflect-by-history skill ([93d649a](https://github.com/korchasa/flowai/commit/93d649a266fa1cafc616102ad8ea455316c915c0))
* **core:** add parallel execution to deno task check and review/commit skills ([e715832](https://github.com/korchasa/flowai/commit/e715832d15bae08df09db261deef34a72d0e9b4a))
* **pipeline:** add flowai-pipeline-sdlc — local SDLC pipeline without GitHub ([cd20ac2](https://github.com/korchasa/flowai/commit/cd20ac23242922f741994388d277d251b0d99aba))


### Bug Fixes

* **plan:** make critique step automatic instead of asking permission ([65e801b](https://github.com/korchasa/flowai/commit/65e801bd8e6543c2b6f07dc0ff8586e609557615))
* **update:** handle invalid YAML in parseFrontmatter gracefully ([e66c605](https://github.com/korchasa/flowai/commit/e66c605d111ff3131120644243d89bc266280f49))


### Chores

* **framework:** update flowai framework ([6f9d2c9](https://github.com/korchasa/flowai/commit/6f9d2c9de3b0dc055e6658504baad39c53f18442))


### Documentation

* **ides:** add session/conversation history storage comparison ([1930a92](https://github.com/korchasa/flowai/commit/1930a92110e7200d214b3218f04d8fd7f5a1de2c))


### Code Refactoring

* **core:** remove flowai-executor agent ([7b133a3](https://github.com/korchasa/flowai/commit/7b133a3ae7366885648a74589f6a91e603a5398a))
* **pipeline:** add flowai- prefix to all pipeline pack primitives ([84ee35f](https://github.com/korchasa/flowai/commit/84ee35f085855be5973391558ed45777e51d3507))

### [0.4.7](https://github.com/korchasa/flowai/compare/v0.4.6...v0.4.7) (2026-03-31)


### Bug Fixes

* **devtools:** correct Claude Code rule format in engineer-rule skill ([f8477bb](https://github.com/korchasa/flowai/commit/f8477bb76fa0e6fa88400c22fe086a3dc0a9f595))

### [0.4.6](https://github.com/korchasa/flowai/compare/v0.4.5...v0.4.6) (2026-03-30)


### Code Refactoring

* **pipeline:** rename automation→pipeline pack, inline PM into orchestrator, fix test-fitting in benchmarks ([f30fd9a](https://github.com/korchasa/flowai/commit/f30fd9a1f44fec9ffac3d1f6c9bdab4860e606ff))


### Documentation

* add benchmark test-fitting and static mocks rules, clarify cross-pack ref checker ([cb965fa](https://github.com/korchasa/flowai/commit/cb965fa2333152d6df1f28dc293678d28b7bf83e))

### [0.4.5](https://github.com/korchasa/flowai/compare/v0.4.4...v0.4.5) (2026-03-30)


### Features

* **automation:** add automation pack with SDLC pipeline, role-specific subagents, and benchmarks ([9ad0482](https://github.com/korchasa/flowai/commit/9ad048212608863b5e3a06d96b9c994c33ba8610))
* **benchmarks:** add benchmark system for subagents ([8b738c5](https://github.com/korchasa/flowai/commit/8b738c574f72c9292d42605d9546a271f3e6f007))


### Bug Fixes

* **hook:** isGitCommit handles quoted strings, -c flags, and subshells ([7b5e194](https://github.com/korchasa/flowai/commit/7b5e1943c5731cecf570775e60bb83f4d8b61ad0))


### Code Refactoring

* **skills:** make flowai-init/flowai-update stack-agnostic for command configuration ([abdea22](https://github.com/korchasa/flowai/commit/abdea229adf4b188d566737befc69a3276271ae4))


### Chores

* **framework:** update flowai framework ([7421bc6](https://github.com/korchasa/flowai/commit/7421bc6950ee4ad375bfa657fe060c4b8d0a4af5))


### Documentation

* **framework:** add automation pack to AGENTS.md packs list ([58ba3fe](https://github.com/korchasa/flowai/commit/58ba3fec6c95f2abde645a61926d5b9d9ea9ebc0))

### [0.4.4](https://github.com/korchasa/flowai/compare/v0.4.3...v0.4.4) (2026-03-29)


### Code Refactoring

* **benchmarks:** expand benchmark coverage and compress docs to reference benchmarks ([2f6cdd0](https://github.com/korchasa/flowai/commit/2f6cdd07a44bbf0947a442fae42459cd4c5e0ce4))

### [0.4.3](https://github.com/korchasa/flowai/compare/v0.4.2...v0.4.3) (2026-03-29)


### Code Refactoring

* **agent:** restrict flowai-skill-adapter to Bash-only tools ([c651385](https://github.com/korchasa/flowai/commit/c651385ab48d982a9fd122b9fcf183125987ce70))

### [0.4.2](https://github.com/korchasa/flowai/compare/v0.4.1...v0.4.2) (2026-03-28)


### Bug Fixes

* **cli:** exclude benchmarks and test files from skill distribution ([e98290d](https://github.com/korchasa/flowai/commit/e98290d779b09ce374ac966279a0fb74bfa81f55))


### Code Refactoring

* add flowai- prefix to all framework hooks and agents ([ff68b45](https://github.com/korchasa/flowai/commit/ff68b4590a817e4f8a3f5dcaa73acb5b1ec71907))

### [0.4.1](https://github.com/korchasa/flowai/compare/v0.4.0...v0.4.1) (2026-03-28)


### Bug Fixes

* **ci:** stop tracking generated flowai-hooks.json ([b069ed2](https://github.com/korchasa/flowai/commit/b069ed25bdc757fbee01be480bafa840f2c32816))
* **cli:** run sync integration test in temp dir to avoid side effects ([33da8f6](https://github.com/korchasa/flowai/commit/33da8f65ec0489418c8d8ef721eb0822e9a84cc7))

### [0.3.9](https://github.com/korchasa/flowai/compare/v0.3.8...v0.3.9) (2026-03-28)


### Features

* **benchmarks:** add pack-scoped sandbox isolation and cross-pack reference validation ([2577303](https://github.com/korchasa/flowai/commit/25773036c196d1db43c8f699a1ba5390579f0cba))
* **benchmarks:** generate AGENTS.md from templates, add CLAUDE.md symlinks ([e86502b](https://github.com/korchasa/flowai/commit/e86502bb93c0b5cca4013c4db1d8a69b4ecc0012))
* **benchmarks:** switch judge to Claude CLI, add parallel execution and explicit trace IDs ([f75c2f1](https://github.com/korchasa/flowai/commit/f75c2f187fe4c888c2f513099d4f6999712b1357))
* **cli:** add non-interactive config generation for -y flag ([d8bffa7](https://github.com/korchasa/flowai/commit/d8bffa73ac469110723dd7ae81bbc4b8630e27ba))
* **configure-deno-commands:** require parallel buffered check execution ([5ab5860](https://github.com/korchasa/flowai/commit/5ab5860d8882abf3a14316ee70efee1350a6aaad))
* **flowai-plan:** improve variant selection flow and fix interactive benchmark infrastructure ([1b47450](https://github.com/korchasa/flowai/commit/1b474503a61d12d60b03baa1edefb04225056d98))
* **framework,cli:** implement pack system — flowai-* renaming, hooks/scripts, rich sync output ([5662396](https://github.com/korchasa/flowai/commit/56623963e4c7bb3c914770dadce43ba4c20383e2))
* **framework:** add skill adaptation to flowai-update ([47fdfc6](https://github.com/korchasa/flowai/commit/47fdfc6d13ef7adfb7ee027be7aa3277ecc5f056))
* **framework:** migrate benchmarks and runner to pack structure ([4b8161b](https://github.com/korchasa/flowai/commit/4b8161bab811afb3d9105fa9738e55c978a9bc1a))
* **hooks:** add framework hooks with IDE-specific config generation ([729fa34](https://github.com/korchasa/flowai/commit/729fa34ac3352ccc9054ee57a1af149cc9033f62))


### Bug Fixes

* **benchmarks:** handle dynamic exit_code_zero in score test ([d85da90](https://github.com/korchasa/flowai/commit/d85da90d3b165645e313db589d457015146bb5d3))
* **benchmarks:** isolate sandbox with git init to prevent agent escaping to parent repo ([27d5386](https://github.com/korchasa/flowai/commit/27d5386ca57b23fffb977e536058d69fd9165209))
* **benchmarks:** overhaul benchmark infrastructure for reliability ([057e140](https://github.com/korchasa/flowai/commit/057e1406e0b6594a3fb7fb98f2f5d78236929d15))
* **benchmarks:** pass judge evidence via file to avoid E2BIG crashes ([c495e47](https://github.com/korchasa/flowai/commit/c495e471ac20c9877cfedb83f2c716e7d31463c9))
* **benchmarks:** update paths after pack migration, remove stale fixturePath overrides ([94fcc98](https://github.com/korchasa/flowai/commit/94fcc98348b1f61b6a6bf5f54f2e330095d8114c))
* **flowai-plan:** enable interactive mode in basic benchmark ([7e1357e](https://github.com/korchasa/flowai/commit/7e1357e0d498d1fab7dc354f78f0465439222f44))
* **flowai-review:** add deletion guard for entire directories ([f7bf231](https://github.com/korchasa/flowai/commit/f7bf2311595d8ae987ae0ea632386400465e6b63))


### Chores

* remove flowai-example and prevent re-creation ([f65bed4](https://github.com/korchasa/flowai/commit/f65bed4108857fa9fb6524de9e11014ad56b2e58))


### Documentation

* **AGENTS.md:** add TypeScript LSP plugin caveat for export ordering ([6551b41](https://github.com/korchasa/flowai/commit/6551b41af375670bc5dd35427b875035756d0c6b))
* merge RND control primitives data into ides-difference.md and remove source ([b3c4960](https://github.com/korchasa/flowai/commit/b3c49601fba9da7605845d17d3a96a1ebac0e355))
* remove duplicate build-in-ide-tools.md (data already in ides-difference.md) ([3c2b305](https://github.com/korchasa/flowai/commit/3c2b305d1fbf804f3fff5d762acc403fdcf3ba4b))
* **rnd:** add Claude Code CLI feature analysis ([d510616](https://github.com/korchasa/flowai/commit/d5106165d5eb4f21a57233c5dfbb2feb3948bf1e))
* **rnd:** add Hyperagents paper practical conclusions with evidence ([d7b9325](https://github.com/korchasa/flowai/commit/d7b93252d96b446a04537d14bf84eed74fdd104c))
* **spec:** add draft spec for skill versioning feature ([24c3100](https://github.com/korchasa/flowai/commit/24c3100666e5632038447000eae1548885164169))
* **spec:** add skill versioning specification ([7996942](https://github.com/korchasa/flowai/commit/7996942e6069bafcf89d20db4aacec7c4d6d5f06))
* update IDE comparison — add plugin systems, remove Codex/Antigravity ([e395cdf](https://github.com/korchasa/flowai/commit/e395cdff5857fd93e30c40a57aab67a8289719ff))
* update whiteboard with packs plan, add plugin bundles comparison, remove stale spec ([bac6946](https://github.com/korchasa/flowai/commit/bac69460256f5c785138060af351c56d461752cd))


### Agent Changes

* maintenance — fix flow-* naming, improve skill instructions, add JSDoc ([c247581](https://github.com/korchasa/flowai/commit/c247581f535255858c9f096487e7d9f2f74dea60))


### Build System

* add CI integrity checks and update judge model ([cf9552e](https://github.com/korchasa/flowai/commit/cf9552e454a160c5cf434eaf2bc8f549f48bd3af))
* pin GitHub Actions to SHA checksums ([9b06f47](https://github.com/korchasa/flowai/commit/9b06f47d34f859789d0ed5a28261cd4bc534c1a0))


### Code Refactoring

* **benchmarks:** improve judge evidence, fix score calculation, add safety ([4b3b547](https://github.com/korchasa/flowai/commit/4b3b5474c43a6490c27c53b102609ec8b5c7e49c))
* **benchmarks:** migrate to @bench/ import map and clean up checklist types ([824c363](https://github.com/korchasa/flowai/commit/824c3636e27cb211667db77320ad90bb19f16b37))
* **benchmarks:** require agentsTemplateVars, remove legacy agentsMarkdown ([d46ca49](https://github.com/korchasa/flowai/commit/d46ca49ebc94ef322596b4cecf5e0b31ae4f3fde))
* **benchmarks:** split trace.ts into modular architecture ([bf9eb68](https://github.com/korchasa/flowai/commit/bf9eb686ee9f043fdd1bb0c5cb8eba1f1c5eba88))
* co-locate benchmarks with skills (FR-BENCH.COLOC) ([f704102](https://github.com/korchasa/flowai/commit/f704102bd599770b79f23926c009fec19d083f6b))
* rename AssistFlow to flowai across the project ([a4ec268](https://github.com/korchasa/flowai/commit/a4ec26892799004667c246b0bf6377a6999ce091))
* rename test files to Deno _test.ts convention ([8cc402f](https://github.com/korchasa/flowai/commit/8cc402f3b73b8f0e0bb1d8e335b03df3e97f2af0))

### [0.3.8](https://github.com/korchasa/flowai/compare/v0.3.7...v0.3.8) (2026-03-24)


### Features

* **framework:** migrate whiteboard from single file to per-session directory ([97419e3](https://github.com/korchasa/flowai/commit/97419e3a71077db1852478a9102489ba8a8e7b2e))


### Bug Fixes

* correct deno fmt exclude config and sync flow-review whiteboard path ([3f61915](https://github.com/korchasa/flowai/commit/3f619156b6cc30288626bd1bcc8434059467e86a))


### Chores

* remove .claude/ from tracking and add to .gitignore ([96ec644](https://github.com/korchasa/flowai/commit/96ec644e427cad4e9180d2ea9f53420c65f12443))


### Documentation

* **agents:** update whiteboard references to per-session whiteboards directory ([d39e48c](https://github.com/korchasa/flowai/commit/d39e48c1f81bb8a862e8a907f9816839faaf450e))


### Styles

* apply deno fmt formatting ([d6753be](https://github.com/korchasa/flowai/commit/d6753bec8f2bfe689bc054e8dbd4dc41e2967a14))

### [0.3.7](https://github.com/korchasa/flowai/compare/v0.3.6...v0.3.7) (2026-03-24)


### Features

* **cli:** --version checks for updates and shows update command ([dc0db22](https://github.com/korchasa/flowai/commit/dc0db22023ae52c56cf0fa1d3fde5e1e256bedaa))
* **framework:** add explicit git diff commands to flowai-update skill ([3dab615](https://github.com/korchasa/flowai/commit/3dab6157ac6f0f159c55301642fcb8964a282508))
* **framework:** add interactive-teaching-materials skill ([bbbda6e](https://github.com/korchasa/flowai/commit/bbbda6e1f19a1c0e07b9310d8fe642a9da433b82))
* **framework:** mandatory Documentation Audit with gate and report template ([7e90ff5](https://github.com/korchasa/flowai/commit/7e90ff5be963fbf9c6e80abac3295e9f64ad89e2))


### Tests

* **benchmarks:** add auto-docs scenarios and .flowai.yaml config ([2bc7fdb](https://github.com/korchasa/flowai/commit/2bc7fdbf0e038d96e26c7307bcae459346b645d8))

### [0.3.6](https://github.com/korchasa/flowai/compare/v0.3.5...v0.3.6) (2026-03-23)


### Features

* **cli,framework:** add CLI update step to flowai-update skill and version hint in IDE guard ([3529b98](https://github.com/korchasa/flowai/commit/3529b98f978c0e2c3a0f1f3c47a5ff38da81d850))


### Bug Fixes

* **cli,framework:** clarify flowai sync subcommand in IDE context ([dd00d61](https://github.com/korchasa/flowai/commit/dd00d61f58f4b12dc0db239356d659674c92269e))


### Documentation

* update README and requirements for post-0.3.2 changes ([a757823](https://github.com/korchasa/flowai/commit/a757823323d6ced644379f93382776ef0085ef4a))

### [0.3.5](https://github.com/korchasa/flowai/compare/v0.3.2...v0.3.5) (2026-03-23)


### Features

* **benchmarks:** add 25 new benchmark scenarios for framework skills ([8673a36](https://github.com/korchasa/flowai/commit/8673a36cbc79ac080714d5f0bb59b4c498d1e6ee))
* **benchmarks:** migrate to stream-json, add NO_COLOR support, skip logic ([24338aa](https://github.com/korchasa/flowai/commit/24338aa1eb98a96aace698aa1a43bf3c7c30597e))
* **cli:** interactive update prompt with deno.lock pinning fix ([1040dea](https://github.com/korchasa/flowai/commit/1040deaac22bea796a30297902c6bc0372e75c62))
* **framework:** add flowai-update skill and CLI IDE context guard ([e4c072f](https://github.com/korchasa/flowai/commit/e4c072fd386c85bf2d3975fe0c90c19e8352cf15))
* **framework:** enrich variant analysis with Risks and Trade-offs ([15fe5cd](https://github.com/korchasa/flowai/commit/15fe5cdcfb668f323044f6b52ff61a69ce4cf67a))
* **scripts:** auto-disable ANSI colors when running under Claude Code ([7550a00](https://github.com/korchasa/flowai/commit/7550a00d0f53b77c933c657402def55916357cd8))


### Bug Fixes

* **benchmarks:** add interactive mode to review scenarios (P3) ([c7f96d8](https://github.com/korchasa/flowai/commit/c7f96d88621d4ab4b74eca5b95f7703abecbe151))
* **benchmarks:** fix P5 strict checklists — skill fixes and interactive mode ([021a1f4](https://github.com/korchasa/flowai/commit/021a1f49c4ddca8fbdb0df3c6e796d5f34b655ef))
* **benchmarks:** fix P6 deterministic failures in flowai-commit scenarios ([5767164](https://github.com/korchasa/flowai/commit/576716442a4feb1781db1237d54c314a36bc09a9))
* **benchmarks:** switch engineer-skill/subagent scenarios to .cursor/ to avoid CLI write block ([3558527](https://github.com/korchasa/flowai/commit/355852710ea2d6428aa58d7f9a80dbfaa80d6b2b))
* **cli:** add explicit type annotation to cliffy action callbacks ([53c8674](https://github.com/korchasa/flowai/commit/53c86749b98ba7ca6f38f611b6abb5fd2de46db5))
* **cli:** resolve TS2345 in cliffy action callbacks, add deno check to task-check ([4e98269](https://github.com/korchasa/flowai/commit/4e98269fd5b523813cee64df0af43fbe66a53701))
* **framework:** use system temp dir instead of _research_tmp in deep-research skill ([bb37250](https://github.com/korchasa/flowai/commit/bb372500b31dfa3b5dc1746df960285c2a0e73b8))


### Code Refactoring

* **framework:** remove flowai-ai-skel-ts (moved to ai-skel-ts library) ([fa261d5](https://github.com/korchasa/flowai/commit/fa261d5bb3d233e980da0787454e129e2124b4e1))
* **skills:** rename flowai-manage-github-tickets-by-mcp → flowai-manage-github-tickets ([54553c3](https://github.com/korchasa/flowai/commit/54553c319dd430bcb5e992cfcf1cdbe01b56489d))
* **skills:** rename flowai-playwright-cli → flowai-browser-automation ([8e2ba57](https://github.com/korchasa/flowai/commit/8e2ba5792e3e1c5fdbb75fd63606ea8ce863b4a2))


### Agent Changes

* add Benchmark TDD flow to project instructions ([ae12daa](https://github.com/korchasa/flowai/commit/ae12daa5de8c4d5e4a26b125fbe8a6f55841cfdb))
* **flowai-commit:** add suggest-reflect step after commit ([00a6910](https://github.com/korchasa/flowai/commit/00a69102ef599110f29161c32ac4506c79f7ca66))


### Tests

* **flowai-review-and-commit:** add suggest-reflect benchmark scenarios ([83b00a9](https://github.com/korchasa/flowai/commit/83b00a9714c013136d23ffa8d846a723686fe37b))


### Documentation

* clean whiteboard — only remaining TODO items ([a97a033](https://github.com/korchasa/flowai/commit/a97a033c53867bb383a674ea683086280339a226))
* update whiteboard — ai-skel-ts removed from framework ([4a87a0f](https://github.com/korchasa/flowai/commit/4a87a0ff887e7d3c444586645ede21c909ea97c8))
* update whiteboard — P4 resolved ([c90b4d1](https://github.com/korchasa/flowai/commit/c90b4d17b67e6fc0608b8c44b805e5bdd4c85156))
* update whiteboard — P5 resolved ([2fca5ca](https://github.com/korchasa/flowai/commit/2fca5caaaaac8994ffbb0559b62b0ca09183740a))
* update whiteboard — P6 partially resolved ([4746643](https://github.com/korchasa/flowai/commit/474664321ea3d43454a04d63aaeb01362afe19f4))
* **versioning:** add draft spec for per-skill semantic versioning ([4f95fe7](https://github.com/korchasa/flowai/commit/4f95fe76bfb9817c09aae77d5d7d6d6b76f0f038))


### Chores

* **benchmarks:** tune scenario timeouts, interactive mode, and params ([cfc7031](https://github.com/korchasa/flowai/commit/cfc703179b561d6ec739ad395026ce005589d98b))
* **release:** 0.3.3 ([961e332](https://github.com/korchasa/flowai/commit/961e332c3c27c8ce047cd07ca242461aaff8ebb8))
* **release:** 0.3.4 ([c7e9ec2](https://github.com/korchasa/flowai/commit/c7e9ec2b3b9b2ba2b2f8d0d863340fc62b843254))
* **scripts:** add IDE environment detection utility script ([c5566c0](https://github.com/korchasa/flowai/commit/c5566c03fc9b63c876057b464dc08708d86aa759))

### [0.3.4](https://github.com/korchasa/flowai/compare/v0.3.2...v0.3.4) (2026-03-23)


### Features

* **benchmarks:** add 25 new benchmark scenarios for framework skills ([8673a36](https://github.com/korchasa/flowai/commit/8673a36cbc79ac080714d5f0bb59b4c498d1e6ee))
* **benchmarks:** migrate to stream-json, add NO_COLOR support, skip logic ([24338aa](https://github.com/korchasa/flowai/commit/24338aa1eb98a96aace698aa1a43bf3c7c30597e))
* **cli:** interactive update prompt with deno.lock pinning fix ([1040dea](https://github.com/korchasa/flowai/commit/1040deaac22bea796a30297902c6bc0372e75c62))
* **framework:** add flowai-update skill and CLI IDE context guard ([e4c072f](https://github.com/korchasa/flowai/commit/e4c072fd386c85bf2d3975fe0c90c19e8352cf15))
* **framework:** enrich variant analysis with Risks and Trade-offs ([15fe5cd](https://github.com/korchasa/flowai/commit/15fe5cdcfb668f323044f6b52ff61a69ce4cf67a))
* **scripts:** auto-disable ANSI colors when running under Claude Code ([7550a00](https://github.com/korchasa/flowai/commit/7550a00d0f53b77c933c657402def55916357cd8))


### Bug Fixes

* **benchmarks:** add interactive mode to review scenarios (P3) ([c7f96d8](https://github.com/korchasa/flowai/commit/c7f96d88621d4ab4b74eca5b95f7703abecbe151))
* **benchmarks:** fix P5 strict checklists — skill fixes and interactive mode ([021a1f4](https://github.com/korchasa/flowai/commit/021a1f49c4ddca8fbdb0df3c6e796d5f34b655ef))
* **benchmarks:** fix P6 deterministic failures in flowai-commit scenarios ([5767164](https://github.com/korchasa/flowai/commit/576716442a4feb1781db1237d54c314a36bc09a9))
* **benchmarks:** switch engineer-skill/subagent scenarios to .cursor/ to avoid CLI write block ([3558527](https://github.com/korchasa/flowai/commit/355852710ea2d6428aa58d7f9a80dbfaa80d6b2b))
* **cli:** add explicit type annotation to cliffy action callbacks ([53c8674](https://github.com/korchasa/flowai/commit/53c86749b98ba7ca6f38f611b6abb5fd2de46db5))
* **framework:** use system temp dir instead of _research_tmp in deep-research skill ([bb37250](https://github.com/korchasa/flowai/commit/bb372500b31dfa3b5dc1746df960285c2a0e73b8))


### Code Refactoring

* **framework:** remove flowai-ai-skel-ts (moved to ai-skel-ts library) ([fa261d5](https://github.com/korchasa/flowai/commit/fa261d5bb3d233e980da0787454e129e2124b4e1))
* **skills:** rename flowai-manage-github-tickets-by-mcp → flowai-manage-github-tickets ([54553c3](https://github.com/korchasa/flowai/commit/54553c319dd430bcb5e992cfcf1cdbe01b56489d))
* **skills:** rename flowai-playwright-cli → flowai-browser-automation ([8e2ba57](https://github.com/korchasa/flowai/commit/8e2ba5792e3e1c5fdbb75fd63606ea8ce863b4a2))


### Agent Changes

* add Benchmark TDD flow to project instructions ([ae12daa](https://github.com/korchasa/flowai/commit/ae12daa5de8c4d5e4a26b125fbe8a6f55841cfdb))
* **flowai-commit:** add suggest-reflect step after commit ([00a6910](https://github.com/korchasa/flowai/commit/00a69102ef599110f29161c32ac4506c79f7ca66))


### Tests

* **flowai-review-and-commit:** add suggest-reflect benchmark scenarios ([83b00a9](https://github.com/korchasa/flowai/commit/83b00a9714c013136d23ffa8d846a723686fe37b))


### Documentation

* clean whiteboard — only remaining TODO items ([a97a033](https://github.com/korchasa/flowai/commit/a97a033c53867bb383a674ea683086280339a226))
* update whiteboard — ai-skel-ts removed from framework ([4a87a0f](https://github.com/korchasa/flowai/commit/4a87a0ff887e7d3c444586645ede21c909ea97c8))
* update whiteboard — P4 resolved ([c90b4d1](https://github.com/korchasa/flowai/commit/c90b4d17b67e6fc0608b8c44b805e5bdd4c85156))
* update whiteboard — P5 resolved ([2fca5ca](https://github.com/korchasa/flowai/commit/2fca5caaaaac8994ffbb0559b62b0ca09183740a))
* update whiteboard — P6 partially resolved ([4746643](https://github.com/korchasa/flowai/commit/474664321ea3d43454a04d63aaeb01362afe19f4))
* **versioning:** add draft spec for per-skill semantic versioning ([4f95fe7](https://github.com/korchasa/flowai/commit/4f95fe76bfb9817c09aae77d5d7d6d6b76f0f038))


### Chores

* **benchmarks:** tune scenario timeouts, interactive mode, and params ([cfc7031](https://github.com/korchasa/flowai/commit/cfc703179b561d6ec739ad395026ce005589d98b))
* **release:** 0.3.3 ([961e332](https://github.com/korchasa/flowai/commit/961e332c3c27c8ce047cd07ca242461aaff8ebb8))
* **scripts:** add IDE environment detection utility script ([c5566c0](https://github.com/korchasa/flowai/commit/c5566c03fc9b63c876057b464dc08708d86aa759))

### [0.3.3](https://github.com/korchasa/flowai/compare/v0.3.2...v0.3.3) (2026-03-23)


### Features

* **benchmarks:** add 25 new benchmark scenarios for framework skills ([8673a36](https://github.com/korchasa/flowai/commit/8673a36cbc79ac080714d5f0bb59b4c498d1e6ee))
* **benchmarks:** migrate to stream-json, add NO_COLOR support, skip logic ([24338aa](https://github.com/korchasa/flowai/commit/24338aa1eb98a96aace698aa1a43bf3c7c30597e))
* **cli:** interactive update prompt with deno.lock pinning fix ([1040dea](https://github.com/korchasa/flowai/commit/1040deaac22bea796a30297902c6bc0372e75c62))
* **framework:** add flowai-update skill and CLI IDE context guard ([e4c072f](https://github.com/korchasa/flowai/commit/e4c072fd386c85bf2d3975fe0c90c19e8352cf15))
* **framework:** enrich variant analysis with Risks and Trade-offs ([15fe5cd](https://github.com/korchasa/flowai/commit/15fe5cdcfb668f323044f6b52ff61a69ce4cf67a))
* **scripts:** auto-disable ANSI colors when running under Claude Code ([7550a00](https://github.com/korchasa/flowai/commit/7550a00d0f53b77c933c657402def55916357cd8))


### Bug Fixes

* **benchmarks:** add interactive mode to review scenarios (P3) ([c7f96d8](https://github.com/korchasa/flowai/commit/c7f96d88621d4ab4b74eca5b95f7703abecbe151))
* **benchmarks:** fix P5 strict checklists — skill fixes and interactive mode ([021a1f4](https://github.com/korchasa/flowai/commit/021a1f49c4ddca8fbdb0df3c6e796d5f34b655ef))
* **benchmarks:** fix P6 deterministic failures in flowai-commit scenarios ([5767164](https://github.com/korchasa/flowai/commit/576716442a4feb1781db1237d54c314a36bc09a9))
* **benchmarks:** switch engineer-skill/subagent scenarios to .cursor/ to avoid CLI write block ([3558527](https://github.com/korchasa/flowai/commit/355852710ea2d6428aa58d7f9a80dbfaa80d6b2b))
* **framework:** use system temp dir instead of _research_tmp in deep-research skill ([bb37250](https://github.com/korchasa/flowai/commit/bb372500b31dfa3b5dc1746df960285c2a0e73b8))


### Code Refactoring

* **framework:** remove flowai-ai-skel-ts (moved to ai-skel-ts library) ([fa261d5](https://github.com/korchasa/flowai/commit/fa261d5bb3d233e980da0787454e129e2124b4e1))
* **skills:** rename flowai-manage-github-tickets-by-mcp → flowai-manage-github-tickets ([54553c3](https://github.com/korchasa/flowai/commit/54553c319dd430bcb5e992cfcf1cdbe01b56489d))
* **skills:** rename flowai-playwright-cli → flowai-browser-automation ([8e2ba57](https://github.com/korchasa/flowai/commit/8e2ba5792e3e1c5fdbb75fd63606ea8ce863b4a2))


### Agent Changes

* add Benchmark TDD flow to project instructions ([ae12daa](https://github.com/korchasa/flowai/commit/ae12daa5de8c4d5e4a26b125fbe8a6f55841cfdb))
* **flowai-commit:** add suggest-reflect step after commit ([00a6910](https://github.com/korchasa/flowai/commit/00a69102ef599110f29161c32ac4506c79f7ca66))


### Tests

* **flowai-review-and-commit:** add suggest-reflect benchmark scenarios ([83b00a9](https://github.com/korchasa/flowai/commit/83b00a9714c013136d23ffa8d846a723686fe37b))


### Documentation

* clean whiteboard — only remaining TODO items ([a97a033](https://github.com/korchasa/flowai/commit/a97a033c53867bb383a674ea683086280339a226))
* update whiteboard — ai-skel-ts removed from framework ([4a87a0f](https://github.com/korchasa/flowai/commit/4a87a0ff887e7d3c444586645ede21c909ea97c8))
* update whiteboard — P4 resolved ([c90b4d1](https://github.com/korchasa/flowai/commit/c90b4d17b67e6fc0608b8c44b805e5bdd4c85156))
* update whiteboard — P5 resolved ([2fca5ca](https://github.com/korchasa/flowai/commit/2fca5caaaaac8994ffbb0559b62b0ca09183740a))
* update whiteboard — P6 partially resolved ([4746643](https://github.com/korchasa/flowai/commit/474664321ea3d43454a04d63aaeb01362afe19f4))
* **versioning:** add draft spec for per-skill semantic versioning ([4f95fe7](https://github.com/korchasa/flowai/commit/4f95fe76bfb9817c09aae77d5d7d6d6b76f0f038))


### Chores

* **benchmarks:** tune scenario timeouts, interactive mode, and params ([cfc7031](https://github.com/korchasa/flowai/commit/cfc703179b561d6ec739ad395026ce005589d98b))
* **scripts:** add IDE environment detection utility script ([c5566c0](https://github.com/korchasa/flowai/commit/c5566c03fc9b63c876057b464dc08708d86aa759))

### [0.3.2](https://github.com/korchasa/flowai/compare/v0.3.1...v0.3.2) (2026-03-20)


### Features

* **cli:** delete excluded framework resources during sync ([72ba321](https://github.com/korchasa/flowai/commit/72ba321260c50d14ff17de13437765704a63514e))

### [0.3.1](https://github.com/korchasa/flowai/compare/v0.3.0...v0.3.1) (2026-03-20)


### Features

* **cli:** implement cross-IDE user resource sync (FR-DIST.USER-SYNC, FR-DIST.MAPPING) ([a34059f](https://github.com/korchasa/flowai/commit/a34059f2475d2c1e92f461cbafcd0311a1ead0f6))
* **framework:** add clarity review criterion and TS no-nested-ternary rule ([67c78a8](https://github.com/korchasa/flowai/commit/67c78a81528df332e3ad486f4b421b80b22ce42f))
* **sync:** implement user commands synchronization across IDEs ([f5471a7](https://github.com/korchasa/flowai/commit/f5471a75c9192b1b1fa36838bad02e280c96d0ac))


### Tests

* **cli:** add commands field to FlowConfig fixtures in main_test ([46c43cc](https://github.com/korchasa/flowai/commit/46c43cc5c1b2c306a85dfe15a722185187eff155))

## 0.3.0 (2026-03-16)


### ⚠ BREAKING CHANGES

* All skill names changed from af-* to flowai-*.
Commands like /af-commit are now /flowai-commit.

Co-authored-by: Cursor <cursoragent@cursor.com>
* **rules:** Rule files moved from .mdc extension to RULE.md in directories.
Cursor IDE will automatically detect and load rules from new structure.

### Features

* add 'fail fast' strategy to AGENTS rules ([8557845](https://github.com/korchasa/flowai/commit/855784514d0a54f89cfa03ee9141a3ec263cedc1))
* add af-skill-generate-code and context-inefficiency benchmark scenario ([bcd1d50](https://github.com/korchasa/flowai/commit/bcd1d5062dc608217a35a8056c906dfb13d2dac6))
* add Cursor desktop and OpenCode guides to skills catalog ([ed5718e](https://github.com/korchasa/flowai/commit/ed5718eff822af1921085dfc0479fcc17571df05))
* add flowai-playwright-cli and update requirements ([e1321c1](https://github.com/korchasa/flowai/commit/e1321c1a032451e2c11b316686e2d8196494e5d9))
* add how-to guide for writing DEP ([723de86](https://github.com/korchasa/flowai/commit/723de86a6d92ad7a6aeeb705ff7a44b4a9d6e414))
* add new commands and enhance existing development workflows ([0926ab2](https://github.com/korchasa/flowai/commit/0926ab25351fc036d8dee32dcb4fecf8f0d2919c))
* add QA command for task verification and cleanup ([73ce2d0](https://github.com/korchasa/flowai/commit/73ce2d0e30f462f8b5d7d67b3bfa7182bd58a8db))
* add reflect command ([27488f2](https://github.com/korchasa/flowai/commit/27488f2d26e8c576dbf4e6cd8736aafe06f91bf7))
* **af-engineer-skill:** add references and scripts ([576ec4d](https://github.com/korchasa/flowai/commit/576ec4dd92b77567d914af0cfc0d7f7e19d25687))
* **af-engineer-subagent:** add subagent engineering skill ([fad0b60](https://github.com/korchasa/flowai/commit/fad0b6070728ddf89eb75700ee195d2e1907a0ca))
* **af-init:** add component inventory and dev commands configuration ([aa42252](https://github.com/korchasa/flowai/commit/aa422520cee9383c5fd293b6d359b26e4ce93233))
* **af-init:** add standard interface commands to project template ([907de72](https://github.com/korchasa/flowai/commit/907de72a23c2a51e199542d77986b72ee8bba5f2))
* **af-init:** improve brownfield workflow and agent template ([70df9b3](https://github.com/korchasa/flowai/commit/70df9b38999f2a91f4ab26fc5acef3454f0851e5))
* **af-init:** move documentation generation from script to agent ([fa66a4b](https://github.com/korchasa/flowai/commit/fa66a4bae492ed1c047de9c6adf3337f4b21ad68))
* **af-init:** preserve PROJECT_RULES on AGENTS regeneration ([82d5968](https://github.com/korchasa/flowai/commit/82d5968912b58e210d96184646ba5a102fe794ec))
* **af-setup-code-style:** add Deno and strict TS setup skills ([e899178](https://github.com/korchasa/flowai/commit/e899178a2fd2d265c28cd7d639f9340fbf5f3d6e))
* **af-skill-ai-skel-ts:** add AI agent scaffold skill ([bc8ac83](https://github.com/korchasa/flowai/commit/bc8ac83faf5593a5d32c2a2f77d2b0beced4f962))
* **af-skill-configure-deno-commands:** add skill for standardizing deno dev commands ([41962cd](https://github.com/korchasa/flowai/commit/41962cd3c777636a839b4626fbf4497fc5c81d71))
* **af-skill-configure-strict-typescript:** add strict TypeScript configuration skill ([dd0f449](https://github.com/korchasa/flowai/commit/dd0f44910c4e4fb3275b521c9b656822a80f275f))
* **agents:** add flowai-console-expert subagent ([36ea657](https://github.com/korchasa/flowai/commit/36ea657e5821c63f0d62f13115f0e29a2361b144))
* **agents:** add general-purpose executor agent ([e79843c](https://github.com/korchasa/flowai/commit/e79843cddc537cae605717ea15ed70e475b19d7f))
* **agents:** specify default models for prompt-engineer and skill-executor ([3a24d18](https://github.com/korchasa/flowai/commit/3a24d18aab7099de6def063f148291e66a4e72cf))
* **bench:** implement secure dockerized execution for benchmarks ([#4](https://github.com/korchasa/flowai/issues/4)) ([ce1d4c1](https://github.com/korchasa/flowai/commit/ce1d4c15745c4f2ac6ec103724016fe6bef1a35a))
* **benchmarks:** add multi-IDE support via adapter pattern ([#6](https://github.com/korchasa/flowai/issues/6)) ([97b19b8](https://github.com/korchasa/flowai/commit/97b19b88064f4fb943fa42e07c1fcf19aaa03537))
* **catalog:** add flowai-commit agent for automated commit workflow ([e597da2](https://github.com/korchasa/flowai/commit/e597da2bf6dca338113394e6950c955edfd70f0b))
* **catalog:** add flowai-convert-cursor-to-claude skill ([65bd29a](https://github.com/korchasa/flowai/commit/65bd29a60325e85d501a118e7c040c0ed7050f3f))
* **catalog:** add flowai-execute and flowai-plan agents ([24ad2ba](https://github.com/korchasa/flowai/commit/24ad2ba5e3bfdc95476095b553051b9a08af21cc))
* **catalog:** add flowai-deep-research skill and flowai-deep-research-worker agent ([43624a6](https://github.com/korchasa/flowai/commit/43624a61dddd0030760b91c2d6c780579a6e4387))
* **catalog:** disable model invocation for engineer and setup skills ([b4670b2](https://github.com/korchasa/flowai/commit/b4670b207af6ff6723dd888096669208c8bfdd08))
* command to build CLAUDE.md file using .cursor/rules ([8a82ab1](https://github.com/korchasa/flowai/commit/8a82ab16ce2e3e02d51f618c2d78c851a9823c56))
* **commands:** add analysis and gap filling step to execution workflow ([887b344](https://github.com/korchasa/flowai/commit/887b34445bf03c6e02df566b97769d41ee681eba))
* **commands:** add docs-check command ([79ab673](https://github.com/korchasa/flowai/commit/79ab673123661979e6f9ac1dd23d133668c8f861))
* **commands:** add error analysis workflow ([3367e92](https://github.com/korchasa/flowai/commit/3367e9230dcef65473c32aa3d912db327d6d5407))
* **commands:** add maintenance command ([f24db45](https://github.com/korchasa/flowai/commit/f24db456efe3d8e291ca64b1548514bb97efbca4))
* **commands:** add task-build-claude-md command with implementation script ([4a48cfd](https://github.com/korchasa/flowai/commit/4a48cfd05d4c9e33bbc495e8de62fe9dd9a6a4b1))
* **commands:** automate commit workflow with atomic grouping ([1033c25](https://github.com/korchasa/flowai/commit/1033c25576efc4894942dab6a0b4823cecc04b8a))
* **commands:** enhance init command workflow ([6a4f8c7](https://github.com/korchasa/flowai/commit/6a4f8c7bb66fd199d4bf1e37ace56796bbc0611e))
* **commands:** implement GODS framework and chat-first reasoning in planning ([90aeb21](https://github.com/korchasa/flowai/commit/90aeb213364c631c0b5f2672496997de37e39e92))
* **commands:** reorganize tasks and add agent rules ([88faf75](https://github.com/korchasa/flowai/commit/88faf75ef04fbc271e5c179e204375fb61952417))
* **core:** integrate AskQuestion and SwitchMode tools for interactive clarification ([babd1fe](https://github.com/korchasa/flowai/commit/babd1feab62a47e706a073d6a34ef5e41372ae7e))
* **cursor:** add initial task docs, rule guidelines, and design docs; update README and .gitignore ([03857ee](https://github.com/korchasa/flowai/commit/03857ee3ee04cf567a9c8f62a15ae35d7e51eac9))
* **deno-cli:** add skill for managing Deno capabilities via CLI ([d3b627f](https://github.com/korchasa/flowai/commit/d3b627f496292ea8977b5f2d3298415c7d5b2c59))
* **deno-deploy:** add local debugging protocol and unstable APIs guide ([2e6cee9](https://github.com/korchasa/flowai/commit/2e6cee9be7c851b0f1131b2da3072e4a34c61e5e))
* **deno-deploy:** add skill for managing Deno Deploy cloud services ([e5d4b10](https://github.com/korchasa/flowai/commit/e5d4b1097ed25e2fbdaed8513dbc30758a074fac))
* **devcontainer:** add Claude Code auth forwarding from macOS Keychain ([99d3fa7](https://github.com/korchasa/flowai/commit/99d3fa771b609fe624ff54c89a8f66b3ee0236e4))
* enforce IDE-agnostic language and update skills ([90fb207](https://github.com/korchasa/flowai/commit/90fb207000082335d74d9e837cdf85d3d96defc7))
* **engineer:** add OpenCode IDE support to all engineer skills and docs ([1e50994](https://github.com/korchasa/flowai/commit/1e50994637e4c8beb7f37e20bda38798390e0ba1))
* **flowai-cli:** add self-update check against JSR registry ([8c63c5e](https://github.com/korchasa/flowai/commit/8c63c5e6bb1b10aa2a65db5e9a4f9fcd82cb202e))
* **flowai-commit:** enforce consolidation-first commit grouping ([78acd15](https://github.com/korchasa/flowai/commit/78acd158961d70562c0b03fdf02145c3c6ddc022))
* **flowai-init:** add 'no tables in chat' rule to AGENTS template ([e8a2d65](https://github.com/korchasa/flowai/commit/e8a2d65eaead9895502654c3cb0f492509f085f3))
* **flowai-init:** add CLAUDE.md symlink step and fix evidence references (FR-INIT.SYMLINK) ([cbde0d4](https://github.com/korchasa/flowai/commit/cbde0d43bedbed15abdbae22ba9e112c110dcf27))
* **flowai-init:** add Deno tooling option to interview ([fbf5151](https://github.com/korchasa/flowai/commit/fbf515151e81b7d9b6d9ddd092f3b404c3d1892a))
* **flowai-init:** split AGENTS.md into domain-scoped files with manifest-driven generation (FR-INIT.IDEMPOTENT) ([1a08122](https://github.com/korchasa/flowai/commit/1a0812217d6cef9722c453cbce4dc628f226c0d6))
* **flowai-reflect:** add undocumented discoveries and automation opportunity analysis ([7071875](https://github.com/korchasa/flowai/commit/7071875ab0379cc917fd64cc2b9b26c631b6ba2c))
* **flowai-executor:** add introduce-yourself step to workflow ([3ad6d54](https://github.com/korchasa/flowai/commit/3ad6d5421294d0fb04875e1cd3b57475d89f0216))
* **flowai-setup-ai-ide-devcontainer:** add feature discovery step and catalog (FR-DEVCONTAINER.FEATURE-DISCOVERY) ([29fef36](https://github.com/korchasa/flowai/commit/29fef36147e8006087e72ca4a8ef8dd8f168f6e9))
* **flowai-setup-ai-ide-devcontainer:** complete FR-DEVCONTAINER coverage gaps (SDS, benchmarks, multi-CLI) ([7d6e54d](https://github.com/korchasa/flowai/commit/7d6e54d4a329764fa241c6a2265b377079b1a44a))
* implement unified benchmark trace with dashboard and skill grouping ([5474dfb](https://github.com/korchasa/flowai/commit/5474dfbe9c23487c0dd47e48248e1b60f3e8c0b7))
* **install:** add --yes/-y flag for non-interactive execution ([af87bc2](https://github.com/korchasa/flowai/commit/af87bc2a72791b84ee2dc894773e9329beb11188))
* **install:** add global installer for per-IDE agent/skill symlinks (FR-DIST) ([94817b5](https://github.com/korchasa/flowai/commit/94817b5a2118a8b1eae9c2d88b2de6cef6c70ce2))
* **install:** add remote execution and shell bootstrap (FR-DIST.UPDATE) ([b6de621](https://github.com/korchasa/flowai/commit/b6de621cd0b5cd1cb7ffd77348b2655fc15963ee))
* integrate product vision into AGENTS.md and af-init ([#5](https://github.com/korchasa/flowai/issues/5)) ([2d786db](https://github.com/korchasa/flowai/commit/2d786db3aed034fe92afe8bcf852516f883b284a))
* introduce .dev/ SPOT directory with symlink-based multi-IDE support ([9ac2a13](https://github.com/korchasa/flowai/commit/9ac2a1318ddde135193dac725088cfab790cc880))
* **maintenance:** add deno task scripts and config ([1a14040](https://github.com/korchasa/flowai/commit/1a140403747efab3a485954007f71444b61caf82))
* **mcp:** add configuration for Cloudflare browser rendering server ([d7e202f](https://github.com/korchasa/flowai/commit/d7e202fbfc3a59eb6300790fdbc847dae06ffe3f))
* migrate framework Python scripts to Deno/TypeScript (FR-PY-MIGRATE) ([0a778c1](https://github.com/korchasa/flowai/commit/0a778c1fc7e37ce41135b52f91c9f25efbb1955e))
* **planning:** add Plan Persistence rule to save plans to whiteboard.md ([e00c89f](https://github.com/korchasa/flowai/commit/e00c89fd8100c870a6ca6c4b91569b72cdedbfed))
* replace /check with iterative /check-and-fix command ([94f7627](https://github.com/korchasa/flowai/commit/94f762709f2a34571833eb455163aada3d825e5c))
* **rules:** add skill-creator guide and scripts ([f5961dc](https://github.com/korchasa/flowai/commit/f5961dcbb393643b00df2401d790eda051ced94f))
* **settings:** update permissions and add additional directories for flowai-review-and-commit ([5e81f60](https://github.com/korchasa/flowai/commit/5e81f60d8524b75c7cf0e5a60dbd0480c020cda5))
* **skills:** add flowai-spec skill for phased feature specifications ([294a12c](https://github.com/korchasa/flowai/commit/294a12cc54e433909f773500344791e5cdabbbb9))
* **skills:** close FR-UNIVERSAL.SCRIPTS–FR-UNIVERSAL.DISCOVERY universal skill & script requirements ([fe11fad](https://github.com/korchasa/flowai/commit/fe11fad59d704d6b17630f6a0e8bf9646cf54426))
* **skills:** enforce FR-UNIVERSAL.AGENTSKILLS agentskills.io compliance with validation and fixes ([c7d1b36](https://github.com/korchasa/flowai/commit/c7d1b362aa22bc82abc4377c2afe7cb706f7c0cb))
* **skills:** enforce FR-UNIVERSAL.XIDE-PATHS cross-IDE script path resolution ([971f660](https://github.com/korchasa/flowai/commit/971f660d05c4b5bbebdc7c5c3dd126a55ac3d2c5))
* **skill:** update flowai-analyze-context to focus on total cost estimation ([fed8ba2](https://github.com/korchasa/flowai/commit/fed8ba2e59a7ca26659c6763ca8af704adc97d8b))
* universal agent format + flowai-cli distribution ([#7](https://github.com/korchasa/flowai/issues/7)) ([45ad03e](https://github.com/korchasa/flowai/commit/45ad03e200589c2a87644ef116ff35c4482ff41f))
* update /investigate command with iterative workflow ([99ee7f0](https://github.com/korchasa/flowai/commit/99ee7f01cbf1d103c41673fa73575e92a3d70abb))
* update commands ([a629309](https://github.com/korchasa/flowai/commit/a629309ce4d7f7bdd7c4f14b1217d26dbe240456))


### Bug Fixes

* **af-init:** align documentation generation with standard schema ([513960a](https://github.com/korchasa/flowai/commit/513960a3b8a392babcdd23b171f9ec3236cca1b3))
* **ci:** exclude integration tests from check (API/env dependent) ([145a126](https://github.com/korchasa/flowai/commit/145a12672bbd3145b51c87308a4a832add522cf5))
* **ci:** pass --config to deno install --global in verify-install job ([0a5a6b4](https://github.com/korchasa/flowai/commit/0a5a6b41c33668c161fde8da23b712cc494ae7ab))
* **devcontainer:** switch Claude Code install to official script, expand features catalog ([4954d73](https://github.com/korchasa/flowai/commit/4954d738dbe01c0aa70e2d1ea6d14a28c002371e))
* **docs:** correct spelling in plan.md instructions ([c83d897](https://github.com/korchasa/flowai/commit/c83d89718c7cf819634d0373afa5aea0b4263f45))
* **docs:** remove extraneous command from installation instructions in README ([4ab2137](https://github.com/korchasa/flowai/commit/4ab21379c4bee9fd01c629f9040faa94e33498de))
* **docs:** update AGENT.md references to AGENTS.md ([988d72e](https://github.com/korchasa/flowai/commit/988d72e5abd36a35878c7d213af3c2cf49074a0e))
* **docs:** update migration instructions in migrate-run-ts.md ([3f8c58a](https://github.com/korchasa/flowai/commit/3f8c58a58cbb2322c4831f32572a4c525b8b6752))
* **install:** use full jsr: specifier for remote execution compatibility ([0da4a94](https://github.com/korchasa/flowai/commit/0da4a94955c6716b80b2667d7fab040df97a4838))
* **publish:** un-exclude generated artifacts from JSR publish ([0bb79f3](https://github.com/korchasa/flowai/commit/0bb79f38d88db640d4643f596ac2ab241adf7021))
* **scripts:** use jsr: specifier in generate_agents.ts; close 10 FR-UNIVERSAL criteria ([7d14e0a](https://github.com/korchasa/flowai/commit/7d14e0aaf29fd4b26b7d34ab9e9ef07df9d43168))
* **security:** bump next from ^14.0.0 to ^15.5.10 in benchmark fixture ([ba4e081](https://github.com/korchasa/flowai/commit/ba4e0813868644f278182b909d4e308cb6365498))
* **skills:** correct script path in analyze-context and remove --headed flag from playwright-cli ([e6a4a5c](https://github.com/korchasa/flowai/commit/e6a4a5ca95affafd344b5042904a9726108ffeb1))


### Tests

* **af-init:** add idempotency benchmark scenario ([f24edaf](https://github.com/korchasa/flowai/commit/f24edaf687c71c41261e6548725fec5661061a63))
* **bench:** add af-init benchmarks and fix runner ([fc90452](https://github.com/korchasa/flowai/commit/fc90452b388a2196e71b3866fa64081257ba6fe1))


### Build System

* exclude markdown files from formatting, cleanup worktrees.json ([2c2a2fe](https://github.com/korchasa/flowai/commit/2c2a2fea6466d91d720c6c4db5a4b9aa92e64918))
* update deno.lock ([ef9543f](https://github.com/korchasa/flowai/commit/ef9543f0193e226ce62bd719764b17a716fdd605))


### Agent Changes

* add evidence links to all acceptance criteria in SRS ([d819ee4](https://github.com/korchasa/flowai/commit/d819ee4bb77ee8d1349fbb9c2427a7f9cebd107c))
* add relative paths rule to AGENTS.md and template ([605e556](https://github.com/korchasa/flowai/commit/605e556454eb40bc1073dfc23f3e724d9bd6c86e))
* **AGENTS:** update guidelines to include post-session review and evidence provision ([f3927e3](https://github.com/korchasa/flowai/commit/f3927e3ede008971910de28047e84ed65c8dd157))
* fix inconsistent punctuation in project rules ([9138896](https://github.com/korchasa/flowai/commit/91388969495ec3e4531fdf6fbc28709115399050))
* **flowai-commit:** add agent: commit type for AI config changes (FR-AGENT-COMMIT) ([f11dcbc](https://github.com/korchasa/flowai/commit/f11dcbce601d651801ef09b6e5c231cc9b2fb5d5))
* **flowai-engineer-hook:** add cross-IDE hook docs and benchmarks (FR-HOOK-DOCS, FR-HOOK-SKILL, FR-CMD-UNIFY) ([202657e](https://github.com/korchasa/flowai/commit/202657e1dbbf5e1b479d2c0eb9e643605aa08f44))
* **flowai-review-and-commit:** implement composite review+commit command (FR-REVIEW-COMMIT) ([5e512cf](https://github.com/korchasa/flowai/commit/5e512cf23b9ed58112c68b3321692ecb3933e545))
* **flowai-review:** inline workflows in composite skill, add sync check and benchmarks ([f804d83](https://github.com/korchasa/flowai/commit/f804d8304d93fd72eb0eb678eb7774ac90884fa2))
* **flowai-setup-ai-ide-devcontainer:** add devcontainer skill, update FR-DIST/FR-DEVCONTAINER requirements ([0408c38](https://github.com/korchasa/flowai/commit/0408c38dd0e8ba2395d8cd2cd9da00c16b472c43))
* replace bare @std/ specifiers with jsr: for standalone script independence ([be2839f](https://github.com/korchasa/flowai/commit/be2839f91cad7d3885a1a225e30d5ced36f09c98))
* replace flowai-qa with flowai-review combining QA and code review roles ([4149a7b](https://github.com/korchasa/flowai/commit/4149a7b8a2240362c1205e86cd16fc10c3e148b5))
* resolve IDE support scope to 3 IDEs (FR-IDE-SCOPE) ([5355740](https://github.com/korchasa/flowai/commit/5355740b4615d0e8da9ccaa13a6d6212a962ce7e))
* use portable <this-skill-dir> placeholder for bundled script paths ([07b005d](https://github.com/korchasa/flowai/commit/07b005d203a9764101131d41e99d502eb0bd0f67))


### Documentation

* add CODE STYLE RULES for Go (Golang) ([e2f806d](https://github.com/korchasa/flowai/commit/e2f806df97fa9aa3c2992deec578b68d4cae44db))
* add code-style-typescript-deno.mdc with TS strict rules and Deno import guidance ([950352c](https://github.com/korchasa/flowai/commit/950352cdb1bf8b5c19a97f2177d1c56983695047))
* add deno-cli and deno-deploy to skill coverage matrix ([acd09fb](https://github.com/korchasa/flowai/commit/acd09fb1badc6734e412a7f56b7f45ecd1b5919b))
* add descriptions to command files for clarity and guidance ([89beca2](https://github.com/korchasa/flowai/commit/89beca27671472bfdbc3fe5a05e50cb22e89eec6))
* add flowai-review-and-commit command and FR-REVIEW-COMMIT/FR-INIT.SYMLINK requirements ([60fb47b](https://github.com/korchasa/flowai/commit/60fb47bbf0531af7810516ad1c982f438abd340e))
* add guidelines for writing Product Requirements Documents (PRD) ([3548cf0](https://github.com/korchasa/flowai/commit/3548cf0858d667c6e07bf95c70ec5e3e7750c4d4))
* add IDE comparison and research documents ([dfa1821](https://github.com/korchasa/flowai/commit/dfa18214d9f8843e3e09f5141928d50e09445da8))
* add JSDoc to benchmark lib, rewrite scripts/AGENTS.md, clean up duplicates ([baf950e](https://github.com/korchasa/flowai/commit/baf950ee9546d07e45c4238146fa1cdb2d3c7411))
* add local check requirement for CI/CD edits ([49e3aa2](https://github.com/korchasa/flowai/commit/49e3aa27a7050876fba20efb512b99b976b59452))
* add logic-focused testing rule to AGENTS.md and template ([a7c8c16](https://github.com/korchasa/flowai/commit/a7c8c1657bedc7445a2ba1a150d736a60bb05902))
* add maintenance report to whiteboard ([7b0473d](https://github.com/korchasa/flowai/commit/7b0473dde820fb3f55982ead3f000d86ab185b35))
* add PoC rules and update task-answer command ([66faf13](https://github.com/korchasa/flowai/commit/66faf13e683d99fe9c17352076f7961285957162))
* add Product Vision Document creation command and guidelines ([3bb9386](https://github.com/korchasa/flowai/commit/3bb93865188bc512be250b00f3d11d810486ff3c))
* add task planning and Q&A session guidelines ([e8f8c61](https://github.com/korchasa/flowai/commit/e8f8c612b1a96a8f1db88616fac2777696965807))
* add task-create-rule.md for Cursor IDE rule development ([3d02338](https://github.com/korchasa/flowai/commit/3d02338019a8f580f03b120b5796647c913d8a35))
* add task-write-skill.md for IDE Skill file creation ([8c7229a](https://github.com/korchasa/flowai/commit/8c7229a4a84c7a7a78fac7b0a72d4204205b48cb))
* **af-do:** clarify skill overview description ([4ec5488](https://github.com/korchasa/flowai/commit/4ec5488cc5c08d0aff1d1e6ce7890ed42beac30e))
* **agents:** clarify TDD RED step scope ([df881c4](https://github.com/korchasa/flowai/commit/df881c4bd82fcd6140c84c87719f7ba8a19321fb))
* **agents:** reformulate session-start doc reading rule ([5b21688](https://github.com/korchasa/flowai/commit/5b21688e38296628b8b40d279d1c5b0bbf5ac54d))
* **bench:** enhance README with Docker isolation details and improved benchmark execution instructions ([be05f93](https://github.com/korchasa/flowai/commit/be05f937e77aa9a5e9983c68561d357e3b76b848))
* clarify documentation language requirements in RULE.md ([11520d5](https://github.com/korchasa/flowai/commit/11520d57412fe4ab5522a94605940aea7bbd05a7))
* clarify GIT_PAGER usage in task-commit.md ([f260fbf](https://github.com/korchasa/flowai/commit/f260fbfa73dd8c2bcbc01c065b6560feadcb3948))
* cleanup docs and tighten commit workflow guidelines ([33e1305](https://github.com/korchasa/flowai/commit/33e13057b104524068b44bd14a962daae87cb9ea))
* clear whiteboard after session ([cfd1531](https://github.com/korchasa/flowai/commit/cfd153154a3f6887f3c33f5a92e448e372423dae))
* **commands:** clarify commit and planning workflows ([7c1b725](https://github.com/korchasa/flowai/commit/7c1b725e86e111ab1fe582c7db2c3aa27bb2eb61))
* **commands:** sync task plan and do checklist ([2a5ff04](https://github.com/korchasa/flowai/commit/2a5ff04f215ff095507b76701e5a892df8a766c4))
* **cursor-desktop-guide:** add readonly field to subagent frontmatter schema ([8236012](https://github.com/korchasa/flowai/commit/8236012de0c2e81670710a3aae28445eea41e9cd))
* **cursor:** add task workflow docs and code style guidelines; remove legacy rules file ([217a4b1](https://github.com/korchasa/flowai/commit/217a4b1029da30eb92da10c5ce54254698d33ae2))
* delete CLAUDE.md ([0f4af28](https://github.com/korchasa/flowai/commit/0f4af283041a32cdbd7d96837a8f8256b22b13a8))
* enhance ides-difference documentation with dedicated AI ignore files and migration options for Claude Code ([3bf995e](https://github.com/korchasa/flowai/commit/3bf995e107c1e94ad97e00a1dd0a120d0634fb09))
* enhance README and AGENTS.md with developer workflow and agent reference ([b8b2333](https://github.com/korchasa/flowai/commit/b8b23338c44223623a1e4ad8ba43af5fbaf3a448))
* enhance README with comprehensive component lists and fixes ([231f8dc](https://github.com/korchasa/flowai/commit/231f8dcad37590d3ac52a86818e05de7dcd2f85b))
* enhance task planning guidelines in task-plan-with-qa.md ([2e01804](https://github.com/korchasa/flowai/commit/2e01804ae23c5f85c1764b35abecdd66875098da))
* enhance task-execute.md for improved clarity and consistency ([c5ef2ab](https://github.com/korchasa/flowai/commit/c5ef2ab06e207c05d49a15593e5d053c75159f72))
* expand documentation philosophy in README and update SRS ([1fbd6f9](https://github.com/korchasa/flowai/commit/1fbd6f994d705127bcb12d5ef42f33422ddb376b))
* expand GIT_PAGER examples in RULE.md ([e0ce7f5](https://github.com/korchasa/flowai/commit/e0ce7f5c98d439bccd650700f37652eb3e2de6c1))
* expand IDE hooks comparison and add contributor dev setup to README ([6794600](https://github.com/korchasa/flowai/commit/67946003e46c2af679417c2b2d87d06b20c87448))
* **maintenance:** fix typo in todo_write tool name ([ca64313](https://github.com/korchasa/flowai/commit/ca64313dfae1f50a09737dac18b71247b8ede4bb))
* **maintenance:** remove explicit whiteboard.md filename references ([3296c6a](https://github.com/korchasa/flowai/commit/3296c6abb56fc6b73c9c392ef321acf4e8e0cc15))
* mark af-reflect as benchmarked in SRS ([0fa6b03](https://github.com/korchasa/flowai/commit/0fa6b03ad50890107e236e599ba4bacc475e294f))
* mark FR-HOOK-DOCS/15/16 criteria as done with evidence, clean up settings.json ([a7d60f4](https://github.com/korchasa/flowai/commit/a7d60f4ca3d83e89680dea72555414b38664e9b3))
* overhaul prompt engineering guides for instant and reasoning models ([a964437](https://github.com/korchasa/flowai/commit/a96443724975ecc646754372b8b8ce6fed8d6728))
* **readme:** simplify README description to refer to Cursor rules ([9bcb414](https://github.com/korchasa/flowai/commit/9bcb4146569de680d4fdb8e0a0a86ed6460c28f1))
* refine control primitives comparison documentation ([52025d5](https://github.com/korchasa/flowai/commit/52025d5615a7c4fe7fb644ffbf38194f6c94c1b8))
* refine task planning guidelines in task-plan-with-qa.md ([cc20c10](https://github.com/korchasa/flowai/commit/cc20c10fce285e6d029d04910db02ccb8a043e81))
* refresh IDE differences with footnotes and new sections ([a3dcb29](https://github.com/korchasa/flowai/commit/a3dcb2936eb493e8c9704f5ec35f49b187db7d10))
* reinforce GIT_PAGER usage in RULE.md ([62b134d](https://github.com/korchasa/flowai/commit/62b134d53dcf0db182f3d1c145e57d48f7c7842f))
* remove interactive clarification requirement and AskQuestion tool references ([0c3acf1](https://github.com/korchasa/flowai/commit/0c3acf11bbfc9987a7a92655cc9e175435cff805))
* remove obsolete RnD documents ([10f68e2](https://github.com/korchasa/flowai/commit/10f68e238b090eede02dba3754a8e883c14d75ef))
* remove outdated task planning guidelines from task-plan-with-qa.md ([3c89134](https://github.com/korchasa/flowai/commit/3c89134477f73086425b9d7b9b17d5fbc1202783))
* rename "Steps" section to "Todo List" in all command docs ([905b24d](https://github.com/korchasa/flowai/commit/905b24d6cae20a217c10893b32f65f7b906ad2ec))
* reorganize R&D documents and add new research notes ([3caad71](https://github.com/korchasa/flowai/commit/3caad71727ddb078fa4767acf25adba0481a863f))
* **requirements:** add FR-INIT af-init, update FR-DOCS/FR-ONBOARD status ([d16a22a](https://github.com/korchasa/flowai/commit/d16a22a0dc518bc4a1f8ec0b71c7622ac33f6081))
* **requirements:** mark FR-DEVCONTAINER.* as completed with evidence ([43048b2](https://github.com/korchasa/flowai/commit/43048b2a1d45e5f8f686c51bcd8090b4469c8085))
* resolve 7 contradictions across SRS, SDS, and AGENTS.md ([02b2116](https://github.com/korchasa/flowai/commit/02b2116dcc929da8850c897d381fc64e04e64d02))
* revise task-create-command documentation for clarity and structure ([82d1653](https://github.com/korchasa/flowai/commit/82d1653349d19d991031a16ac45c113bfc96b2ee))
* rewrite README with Assisted Engineering paradigm and multi-IDE focus ([54c9fcf](https://github.com/korchasa/flowai/commit/54c9fcf595bda4875eee701e24b9f2df9c8275ef))
* **rnd:** add Cursor subagent path to Custom Agents comparison ([7c795de](https://github.com/korchasa/flowai/commit/7c795debc928e06ad0b68e72601fa34ac45f3e13))
* simplify CODE STYLE RULES for TypeScript ([c21dcc7](https://github.com/korchasa/flowai/commit/c21dcc7b1f45d4d75e6e0715be7e6c09b79281b1))
* standardize Key Principles bullets in README with renamed categories (Stages, Rules, Documentation, Project Maintenance, Howto) ([e5405a6](https://github.com/korchasa/flowai/commit/e5405a6a9a83891558347075eaff0e80b4675ac3))
* sync documentation with current command set and workflows ([892eb45](https://github.com/korchasa/flowai/commit/892eb45e53772b52843e9698b404ba58a8bb1d3e))
* sync documentation with new commands ([0c0d4c7](https://github.com/korchasa/flowai/commit/0c0d4c76c6907a6fd8b95afbc53c96b2eb9b620a))
* **task-build-claude-md:** add manual execution restrictions and checklist to CLAUDE.md build guidance ([22b3db2](https://github.com/korchasa/flowai/commit/22b3db283d42c178ce383ba1d56ec33a211fbd37))
* **task-plan:** improve task planning workflow ([034f6e5](https://github.com/korchasa/flowai/commit/034f6e5cb812e51a1b80f36a00b35b10ccade8f8))
* update AGENTS.md generation instructions and checklist ([6b77f2f](https://github.com/korchasa/flowai/commit/6b77f2f3d7520d40441805474a4c0d25057bf366))
* update AGENTS.md with planning rules and dev commands ([b0fff37](https://github.com/korchasa/flowai/commit/b0fff37995b485e9f935f86b89498194cedec9f9))
* update available skills and commands in README ([39d7688](https://github.com/korchasa/flowai/commit/39d7688c9920cb8d9e81cabbb2587c1edc6335cc))
* update command list and count in project documentation ([4c4991d](https://github.com/korchasa/flowai/commit/4c4991dccb4890a23fef27b98453196215b81ec6))
* update command listings and remove references to non-existent run.ts ([0208b38](https://github.com/korchasa/flowai/commit/0208b38fb6e9772231b48deb566eafa5ed019f5b))
* update command references in design and README ([ce3597c](https://github.com/korchasa/flowai/commit/ce3597cebcc02aa0009dbc50c6614f92e8ccfa59))
* update control primitives comparison for cursor rules ([e0087fb](https://github.com/korchasa/flowai/commit/e0087fb25d9871b3c4455717e150d73e122e5b1e))
* update documentation guidelines in RULE.md ([81ec4b4](https://github.com/korchasa/flowai/commit/81ec4b4f95440231dfbfd2469c3e1a896db97f71))
* update FR-INIT, FR-DIST.USER-SYNC, FR-HOOK-SKILL.3, FR-CMD-UNIFY.3 statuses based on implementation audit ([9a16bda](https://github.com/korchasa/flowai/commit/9a16bda55a181b16a0d6b61f9b1bdf61a28249e4))
* update guide counts in requirements and design ([ce49029](https://github.com/korchasa/flowai/commit/ce49029722eb89d85d2674ba5b6d8ae1a43826cf))
* update ides-difference and whiteboard ([f1d7e4d](https://github.com/korchasa/flowai/commit/f1d7e4d95587cd92373338eb5f0aa0048d090624))
* update planning commands and related documentation ([b53989c](https://github.com/korchasa/flowai/commit/b53989c3411c1ac6b4b75151bee7a5ecee2d6cf9))
* update project rules and readme ([dec2feb](https://github.com/korchasa/flowai/commit/dec2feb6fa47ec05bd715304a88ec8cc791abc83))
* update README for monorepo structure ([0c42c67](https://github.com/korchasa/flowai/commit/0c42c67fb96a095d3e65eb9f18db46ec8a413aee))
* update RULE.md to allow user language for notes ([5f9064b](https://github.com/korchasa/flowai/commit/5f9064b0e1618e054e5ed98d98a7477d76cd785c))
* update RULE.md to enforce GIT_PAGER usage ([2a8a563](https://github.com/korchasa/flowai/commit/2a8a563315da9271a93ce113b03fd2e627672ac2))
* update SRS and SDS for af-init and dev commands configuration ([82e31fc](https://github.com/korchasa/flowai/commit/82e31fc2c8d7901bc609ad13c56378112a14a977))
* update SRS/SDS and add product vision ([b464e81](https://github.com/korchasa/flowai/commit/b464e81f9be6e52c8aa19ee2fa50b553ac5f9917))
* update task planning guidelines in task-plan.md ([c7b7772](https://github.com/korchasa/flowai/commit/c7b7772554426e5b79d10eb5b5909ddddd636614))
* update task-answer documentation for clarity and response handling ([0f63f49](https://github.com/korchasa/flowai/commit/0f63f49555c60ca4a5872d3c85f6a90a06762b24))
* update task-check-analyze and task-generate-agents command documentation ([ed35c23](https://github.com/korchasa/flowai/commit/ed35c236fd621cadd657dc0c825dde66fa36771a))
* update task-commit.md to enforce GIT_PAGER usage ([3684c1f](https://github.com/korchasa/flowai/commit/3684c1f921edad9f99e27bdbb0a4b5c2d5f4fa34))
* update task-execute.md to clarify documentation requirements ([76a5171](https://github.com/korchasa/flowai/commit/76a51713399f7ff54aca5af5db1c3c411a8686da))
* update TS strict code style rules to emphasize pure functions and immutability ([18f5710](https://github.com/korchasa/flowai/commit/18f57108fa80f2050512a299d67a176c6e463d1a))
* update whiteboard with deep research skill redesign plan ([d08fa20](https://github.com/korchasa/flowai/commit/d08fa200edc7ccb9165085721af5042e65eb089d))


### Code Refactoring

* adapt trace generator to tasks.guru style and colors ([8590369](https://github.com/korchasa/flowai/commit/85903695892c7c1e733e8411da3dd8a4626f1dd8))
* **af-commit:** simplify atomic commit rules for logical grouping ([bee11e6](https://github.com/korchasa/flowai/commit/bee11e6a08c86747139e0702e2bd35446e33c275))
* **af-commit:** update commit rules and instructions ([410140e](https://github.com/korchasa/flowai/commit/410140e5238b96a78e89b26c70b2940c93935655))
* **af-plan:** deduplicate planning rules, reference AGENTS.md ([cc5cabd](https://github.com/korchasa/flowai/commit/cc5cabde74de02552bd696e506cd87fd9a70d011))
* **agents:** remove explicit model declarations from agent frontmatter ([db909cc](https://github.com/korchasa/flowai/commit/db909ccfd114540f36c57d3425dcf2ac4db2cb47))
* **agents:** restructure to per-IDE subdirs with frontmatter validation ([8684dbb](https://github.com/korchasa/flowai/commit/8684dbb71f71d9d450b8540332fc8da27fd14894))
* **agents:** update flowai-executor ([8f15742](https://github.com/korchasa/flowai/commit/8f15742a5d591f657227b6d89794f4da83bd0ade))
* **catalog:** remove flowai-execute and flowai-plan agents ([8162464](https://github.com/korchasa/flowai/commit/8162464265cb46c0ebc6b29263394c345027e10d))
* **catalog:** remove flowai-debug-by-playwright ([c2d338d](https://github.com/korchasa/flowai/commit/c2d338dbcc43360e7530e411aef137df21799150))
* **catalog:** update flowai-do, flowai-engineer-subagent, flowai-execute, flowai-auto skills ([a8599b5](https://github.com/korchasa/flowai/commit/a8599b5ca9a0d24216a44b767c482571a933f081))
* **catalog:** update flowai-init skill and AGENTS template ([e583524](https://github.com/korchasa/flowai/commit/e583524296d121f4d822c91dd1d760b2b5829e43))
* **catalog:** update flowai-maintenance and flowai-reflect skills ([765eba9](https://github.com/korchasa/flowai/commit/765eba96b3cc223d6818622130c4dfb117715de9))
* **catalog:** update flowai-skill guides ([7fd2976](https://github.com/korchasa/flowai/commit/7fd2976ae6dcc11adc20629ab6377923c47ccab1))
* **commands:** consolidate planning workflows and enhance GODS framework ([14a4afa](https://github.com/korchasa/flowai/commit/14a4afabaddc66226163d529d529ab208891f0b5))
* **commands:** drop task prefix from command files ([8ca231b](https://github.com/korchasa/flowai/commit/8ca231b9c35c736c3c2a6f705e497aa09b447613))
* **commands:** integrate BED-LLM algorithm details into workflow steps ([e9664e0](https://github.com/korchasa/flowai/commit/e9664e0c464896522e821b1dbd2fe6424b6fce50))
* **commands:** remove AskQuestion tool references ([730f2c4](https://github.com/korchasa/flowai/commit/730f2c4c56b7d56da062bbb2feca6a4499f9e1d9))
* **commands:** remove plan-and-execute command ([4c7b591](https://github.com/korchasa/flowai/commit/4c7b5914569bebf6e3eee4e07479af2fe83020a6))
* **commands:** remove unused command files and update documentation ([7285577](https://github.com/korchasa/flowai/commit/72855774b208b163700dc83e0a81c6924aec4fc2))
* **commands:** rename alpha-task-build-claude-md to task-build-agents-md ([3407e1a](https://github.com/korchasa/flowai/commit/3407e1a8ecb41a38c8c368ed113f5d2732855284))
* **commands:** rename validation checklist to verification ([8e55e48](https://github.com/korchasa/flowai/commit/8e55e4872fd53fec8d7f5bbeec8e7ebe48f1d182))
* **commands:** reorganize investigation and analysis workflows ([7238aab](https://github.com/korchasa/flowai/commit/7238aab0f07ed6db9e50ed4225ffe128746da229))
* **cursor:** convert GODS rule to how-to guide ([673c88d](https://github.com/korchasa/flowai/commit/673c88d3698c24a5c1574ee8f89846ca53fda824))
* **docs:** remove standalone vision.md, consolidate into AGENTS.md ([c1e2dfc](https://github.com/korchasa/flowai/commit/c1e2dfcaa4fa1124cbf8f99ce26e57a57fff661f))
* **flowai-init:** make TDD commands in AGENTS.template generic ([8e9ab34](https://github.com/korchasa/flowai/commit/8e9ab34e089b002acb79faed1c3e99c7b2b8c004))
* **flowai-init:** merge analyze/inventory/verify into single script output ([f77ea17](https://github.com/korchasa/flowai/commit/f77ea1723bbc53c8f6700d57210511cef3decda2))
* **flowai-init:** replace manifest-driven generation with agent-native approach ([f7f6a07](https://github.com/korchasa/flowai/commit/f7f6a079305407a4eaf618ed6140b3ab897ed4e3))
* **install:** remove shell bootstrap and fix process hang on exit ([8cad430](https://github.com/korchasa/flowai/commit/8cad430f7d8a999c6874f6db0a15a95bd7193288))
* merge flowai-cli submodule into monorepo ([eb6d983](https://github.com/korchasa/flowai/commit/eb6d9836023e7e10b837136fa202726e4a34bbe1))
* **project:** reorganize file structure into .cursor/ directories ([8b46177](https://github.com/korchasa/flowai/commit/8b46177de97a71f3a7690b2b1174a53837993a24))
* reclassify skill types — engineer→skill, setup→setup-agent ([ff1b347](https://github.com/korchasa/flowai/commit/ff1b347c79f9e6fef07df744478cd2687b034cd5))
* rename af-* prefix to flowai-* ([da1e32b](https://github.com/korchasa/flowai/commit/da1e32b2ab7e84a6fba9e470fc5071e9f14058dd))
* rename agents to flowai-* convention and update references ([91023e2](https://github.com/korchasa/flowai/commit/91023e2799d3619061e95fd2069fb810c255eb21))
* rename catalog/ to framework/ ([f6ab187](https://github.com/korchasa/flowai/commit/f6ab1876a070aa6391acaf3433cdf878a2970963))
* rename create-deno-scripts command to create-scripts ([649ccd4](https://github.com/korchasa/flowai/commit/649ccd4f089aa1909cdf5b780a85aa6a5f0e7da5))
* rename Deno skills to follow flowai-* convention ([01d8ca8](https://github.com/korchasa/flowai/commit/01d8ca8161ec64998b3a9e517ef309ec078cb0d9))
* rename flowai-cli → flowai ([218bdc5](https://github.com/korchasa/flowai/commit/218bdc5f2c21a50b9ea0579a8f7acc622348e1d6))
* replace flowai-configure-strict-typescript with setup-code-style ([7938015](https://github.com/korchasa/flowai/commit/7938015af66ee825781f95bf21dd998f3a1a30f9))
* **rules:** migrate .mdc files to directory-based RULE.md structure ([be73683](https://github.com/korchasa/flowai/commit/be73683abbd9aa3a44fab4d251ae35b7d1c4d261))
* **rules:** remove iOS-specific requirements from main-example rule ([b901ab4](https://github.com/korchasa/flowai/commit/b901ab45d0d2137738f88c36a276ca1b3fbcaabf))
* **skills:** generalize task management tool description ([1754223](https://github.com/korchasa/flowai/commit/17542235b7639056f451f667d6644129b765f9be))
* **skills:** remove flowai-do and flowai-execute, superseded by AGENTS.md rules ([c8fde03](https://github.com/korchasa/flowai/commit/c8fde033a67f5b1f6e01abdd5c25587e6481bfd5))
* **skills:** remove obsolete flowai-auto and flowai-convert-cursor-to-claude skills ([d55f608](https://github.com/korchasa/flowai/commit/d55f60894401c769e8074efb59a5e99358232de3))
* streamline task-create-command.md for clarity and structure ([c806078](https://github.com/korchasa/flowai/commit/c806078f49f42ffaf2d67afb95c3c2b1af53d62a))
* **task-link:** create per-item symlinks from .dev/ and framework/ into IDE dirs ([b3e7c66](https://github.com/korchasa/flowai/commit/b3e7c66981fcb860512702b422eabdf243f2e8a0))
* update do command steps for clarity and verification ([cf48c4c](https://github.com/korchasa/flowai/commit/cf48c4c3bb2edf29a62a6cc7b20e34e42ca2a914))
* update fix attempt rules to use 5-why analysis ([7ce1578](https://github.com/korchasa/flowai/commit/7ce15785f937abc39c87f6406ac4f0a1ebe36d8a))


### Chores

* add worktrees configuration ([985a756](https://github.com/korchasa/flowai/commit/985a75672783c4022109a1c161d4616a7d084400))
* cleanup obsolete rules and update task command instructions ([6034fca](https://github.com/korchasa/flowai/commit/6034fca04ca56796ac5349f842468025e3e8649e))
* **commands:** move build CLAUDE to alpha draft ([107cdfe](https://github.com/korchasa/flowai/commit/107cdfec04029fdb868d0e6fe7652caf9e4dfbb7))
* **cursor:** update commands and add Dockerfile rules ([773c1d1](https://github.com/korchasa/flowai/commit/773c1d18be321c504786a8769690dfbebaccc46b))
* maintenance sweep — refactor trace.ts, fix design.md, add AGENTS.md and JSDoc ([db8f09c](https://github.com/korchasa/flowai/commit/db8f09cf917098faab49bb086fabdd269eaea734))
* remove deprecated commands and rules ([d35ff91](https://github.com/korchasa/flowai/commit/d35ff9159dd3ab3a1aad1d920f31f9185330023d))
* remove deprecated settings.json and whiteboard.md files ([099dec0](https://github.com/korchasa/flowai/commit/099dec056c3e366f9a1da06cb335f3fa3b12b7b9))
* remove obsolete R&D tasks format documentation ([96bb277](https://github.com/korchasa/flowai/commit/96bb27799fc03f5cf2908594fc60acc257235652))
* remove write-skill command ([c099095](https://github.com/korchasa/flowai/commit/c099095c935357ec322262b508143f071f2adc90))
* sync framework skills/agents via flowai-cli ([2a6db9a](https://github.com/korchasa/flowai/commit/2a6db9a070f47c0b15cdfbb7571856a393e56e7b))
* update .gitignore and add .cursorignore ([800f44a](https://github.com/korchasa/flowai/commit/800f44a1c90cba60be40b2eb276b975bc197d8d9))
* update .gitignore and enhance README with new command descriptions ([8ec97a5](https://github.com/korchasa/flowai/commit/8ec97a5e846b701f2281f0b3bf3fd1a0158f7e66))
* update .gitignore to ignore .vscode ([553c382](https://github.com/korchasa/flowai/commit/553c382ca7bccc677a06bb090e1ef063719fbde3))
* update .gitignore to ignore documents directory ([5a4ee0b](https://github.com/korchasa/flowai/commit/5a4ee0b277047079e8adbfd1568aec1a9acf0a16))
* update flowai-cli submodule (PATH docs) ([70671e8](https://github.com/korchasa/flowai/commit/70671e8a28ced0714b03de75ec9b1672bb5c9cdd))
* Update project files and add README.md ([1cb69ba](https://github.com/korchasa/flowai/commit/1cb69baace274ed8c00a131309d265363257540b))
* update repo scaffolding and cleanup ([324ce4e](https://github.com/korchasa/flowai/commit/324ce4e59a416475269a60151340184a93f0d25b))
* update repo URL korchasa/flow → korchasa/flowai ([6b348ac](https://github.com/korchasa/flowai/commit/6b348acb1c1ac10603e671a1075e9cb4d5ae7c15))
* **vscode:** remove .vscode/settings.json ([5fedb82](https://github.com/korchasa/flowai/commit/5fedb82e652d8bedebe20b949679520c79d28e48))


### Styles

* **agents:** normalize markdown formatting in agent definitions ([b1bc8d1](https://github.com/korchasa/flowai/commit/b1bc8d1ece5b9a489ed20b1f0866063e8e31c720))
* **benchmarks:** apply deno fmt formatting ([5e4d78d](https://github.com/korchasa/flowai/commit/5e4d78ddfb317936c46d11f70a98842b1d05406c))
* **benchmarks:** fix quote consistency in consolidate scenario ([3b8d006](https://github.com/korchasa/flowai/commit/3b8d006f800ecf9a387451aca5d134dd780589f0))
* **cursor:** add dependency injection rules for TypeScript classes ([e388495](https://github.com/korchasa/flowai/commit/e38849505fd91190b351563d48cc247882500d64))
* **cursor:** unify headings and formatting in rules and commands ([f6eedc5](https://github.com/korchasa/flowai/commit/f6eedc5be477f69ecc409f9fc061ffb3d2189c01))
* fix trailing whitespace in deno-cli skill ([b1ba46c](https://github.com/korchasa/flowai/commit/b1ba46c6ceff064af92e8bd01fa59266bc1b07bf))
* format benchmark code ([0136679](https://github.com/korchasa/flowai/commit/0136679876e3bc161e21ebafb9fb25685f578faa))
* format cursor skills and agents documentation ([8dc8693](https://github.com/korchasa/flowai/commit/8dc869338c0b2c0dcbea1620028d1d14db63b3d4))
* remove backticks from todo_write in SKILL.md files ([4e62f0d](https://github.com/korchasa/flowai/commit/4e62f0d908ecdfce3857640d4209755400ebe4cb))
* remove emojis from benchmark writing skill ([f72e456](https://github.com/korchasa/flowai/commit/f72e4563ac51d753f85fdf0fc6228a0e8ac90404))
* sync .claude/ from framework and apply formatting fixes ([bec1efb](https://github.com/korchasa/flowai/commit/bec1efbcde39f19cbb59549447fc19b5268d7cc9))


### Continuous Integration

* **release:** merge CI jobs into single pipeline with standard-version automation ([acbfc03](https://github.com/korchasa/flowai/commit/acbfc03c4a94402b3244a66b25386884ecab6aaf))
