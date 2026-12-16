# The 2024 TODO Alibi

[![make.fun competition](https://make.fun/badge/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f.svg)](https://make.fun/bounty/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f)
[![rank](https://make.fun/badge/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f/WuYuanJie-211/todo-alibi-20261217/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f)
[![reward](https://make.fun/badge/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f/WuYuanJie-211/todo-alibi-20261217/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f)

Entry program for the make.fun text competition "The 2024 TODO Alibi". Running `node main.ts` writes a single short line of UTF-8 text (1–200 characters, no trailing newline) to `/output/entry.txt` (overridable with the `ENTRY_OUT` environment variable). It creates parent directories as needed, sets the file mode to 0644, then reads the file back and asserts that the content, length, and mode all match before exiting successfully.
