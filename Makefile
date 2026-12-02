.PHONY: help start check skip grade test check-all check-commits
.DEFAULT_GOAL := help

help:  # plain make: the four commands
	@echo "A lesson, in four commands:"
	@echo "  make start LESSON=01   start lesson 01: your till where lesson 00 ended, its tests in"
	@echo "  make check V=v02       test one version (step) against your code"
	@echo "  make skip V=v02        stuck? copy that version's finished files in"
	@echo "  make grade LESSON=01   every test of the lesson; PASS means done"

# A lesson, in four commands. LESSON is two digits, V is a version: v01 … v43.
# Each script says PASS / FAIL itself, so make's own error line is kept out
# (run scripts/*.sh directly for the exit status).
start:  # make start LESSON=04: your till where lesson 03 ended, lesson 04's tests in
	@scripts/start.sh $(LESSON) || true

check:  # make check V=v12: only v12's test, against your code
	@scripts/check.sh $(V) || true

skip:   # make skip V=v12: copy v12's finished files in (never the tests)
	@scripts/skip.sh $(V) || true

grade:  # make grade LESSON=04: every test of lesson 04, against your code
	@scripts/grade.sh $(LESSON) || true

# For the course itself.
test:
	npx vitest run

check-all:  # what every commit must pass
	npm run --silent check

check-commits:
	@scripts/check-commits.sh
