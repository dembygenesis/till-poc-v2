# Till

A café till screen, built one version at a time.

Every version adds one thing to the one before it and never changes an older
one, so the panel on the right can show any step: `?v=v04` is version 4.

## Follow along

```sh
git clone https://github.com/dembygenesis/till-poc-v2.git till && cd till && npm ci
npm run dev                # http://localhost:3000: the FINISHED till, to look around
make start LESSON=01       # lesson 1 begins: a blank page, lesson 1's tests in
```

Then every lesson runs the same way:

| Command | When | Does |
| --- | --- | --- |
| `make start LESSON=04` | once, at the top of a lesson | your till where lesson 03 ended, lesson 04's tests in (failing) |
| `make check V=v12` | at the end of every step | runs only v12's test against your code |
| `make skip V=v12` | on a step you do not want to type | copies v12's finished files in |
| `make grade LESSON=04` | once, at the end of a lesson | every test of lesson 04 |

## Needs

- Node 20 or newer
