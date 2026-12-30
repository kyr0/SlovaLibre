# Project interface (defuss-vae layout): the same verbs for humans, agents and CI; `make` lists them with usage.
# Service: RUN = foreground command; stdout/stderr → var/log/$(NAME).*, pid → tmp/$(NAME).pid (both gitignored).
NAME ?= volna
RUN  ?= bun scripts/start.ts
N    ?= 50
export RUN
# The Bun that mise.toml pins wins over any other on PATH; empty until `make setup` installs it, or without mise.
BUN_HOME := $(shell PATH="$$PATH:$$HOME/.local/bin" mise where bun 2>/dev/null)
# Recipes call $(BUN): macOS make 3.81 runs one-command recipes without a shell and ignores the PATH exported below.
BUN := $(if $(BUN_HOME),$(BUN_HOME)/bin/bun,bun)
# Installer default dirs as a fallback (uv, bun, mise shims, rustup, go install, dotnet tools): shell recipes find tools
# setup just installed, while tools already on PATH keep precedence.
export PATH := $(if $(BUN_HOME),$(BUN_HOME)/bin:)$(PATH):$(HOME)/.local/bin:$(HOME)/.bun/bin:$(HOME)/.local/share/mise/shims:$(HOME)/.cargo/bin:$(HOME)/go/bin:$(HOME)/.dotnet/tools
LOG   = var/log/$(NAME)
PID   = tmp/$(NAME).pid
# The address comes from the log line the server prints once it listens.
URL   = $$(grep -o 'http://[^ ]*' $(LOG).stdout 2>/dev/null | tail -n 1)
INFO  = p=$$(cat $(PID)); url=$(URL); \
	if curl -fsS -m 3 -o /dev/null "$$url" 2>/dev/null; then health="ok, answering"; else health="NOT answering; see: make log"; fi; \
	printf '%-8s %s\n' "$(NAME)" "running" open "$${url:-unknown}" health "$$health" pid "$$p, up $$(ps -o etime= -p $$p | tr -d ' ')" \
	  logs "$(LOG).stdout, $(LOG).stderr (make log)" stop "make stop"
ALIVE = [ -f $(PID) ] && kill -0 "$$(cat $(PID))" 2>/dev/null

.PHONY: help setup start stop restart status log metrics bench test coverage lint e2e verify
.DEFAULT_GOAL := help

help: ## list the verbs with their usage (default goal)
	@awk -F':.*## ' '/^[a-zA-Z0-9_ -]+:.*## /{printf "  %-12s %s\n", $$1, $$2}' $(firstword $(MAKEFILE_LIST))

setup: ## Install the pinned Bun (with mise), locked packages and the UI reference
# Not `mise exec`: with the shims on PATH it ranks its Bun after Homebrew's, and postinstall gets the wrong one.
	@if command -v mise >/dev/null 2>&1; then mise install && PATH="$$(mise where bun)/bin:$$PATH" && export PATH; fi && \
	bun install --frozen-lockfile
	mkdir -p .agents/skills
	cp -R node_modules/defuss-shadcn/skills/defuss-shadcn .agents/skills/
# Own process group (setsid, else job control) so stop reaps children too; redirected stdio keeps agent shells from hanging.
start: ## build, then run RUN detached: pid in tmp/, stdout|stderr in var/log/
	@mkdir -p var/log tmp
	@if $(ALIVE); then echo "already running"; $(INFO); exit 0; fi; \
	[ -n "$$RUN" ] || { echo "UNKNOWN[start] BC RUN unset"; exit 6; }; \
	$(BUN) run build || exit 1; \
	if command -v setsid >/dev/null 2>&1; then nohup setsid sh -c "$$RUN" >$(LOG).stdout 2>$(LOG).stderr </dev/null & \
	else set -m; nohup sh -c "$$RUN" >$(LOG).stdout 2>$(LOG).stderr </dev/null & set +m; fi; \
	echo $$! >$(PID); i=0; while $(ALIVE) && [ -z "$(URL)" ] && [ $$i -lt 100 ]; do sleep 0.1; i=$$((i+1)); done; \
	if $(ALIVE); then $(INFO); else echo "failed to start:"; tail -n 15 $(LOG).stderr; rm -f $(PID); exit 1; fi

stop: ## SIGTERM the service group, SIGKILL after 5 s
	@if $(ALIVE); then p=$$(cat $(PID)); kill -s TERM -- -$$p 2>/dev/null || kill -s TERM $$p; \
	i=0; while kill -0 $$p 2>/dev/null && [ $$i -lt 50 ]; do sleep 0.1; i=$$((i+1)); done; \
	kill -s KILL -- -$$p 2>/dev/null || true; fi; rm -f $(PID); echo stopped

restart: stop start ## stop, then start

# LSB codes (make prints them as Error N): 0 running, 1 dead with stale pid, 3 stopped.
status: ## running | dead (stale pid) | stopped, as LSB exit codes
	@if $(ALIVE); then $(INFO); \
	elif [ -f $(PID) ]; then echo "dead pid=$$(cat $(PID)); see: make log"; exit 1; \
	else echo stopped; exit 3; fi

log: ## tail stdout and stderr logs (N=50 lines)
	@for f in $(LOG).stdout $(LOG).stderr; do [ -f $$f ] && { echo "== $$f"; tail -n $(N) $$f; }; done; \
	ls $(LOG).* >/dev/null 2>&1 || echo "∅ no logs for $(NAME)"


# What CI runs; the gate runs the same verbs one by one and fails while verify skips any. Fail-fast order: cheapest first.
verify: lint test coverage e2e ## what CI runs: every gate verb, cheapest first
metrics: ## Report the build size and process
	@du -sh dist && $(MAKE) status
bench: ## Check streaming overlap and turn order
	$(BUN) test ./test/stream.test.ts
test: ## Unit and loopback tests
	$(BUN) test ./test
coverage: ## Measure executed TypeScript
	$(BUN) test --coverage ./test
lint: ## Type check and lint
	$(BUN) run lint
# Bun loads .env by itself. The test runs without the public address, because the page may not fetch from there.
e2e: ## Build and exercise the app with Chromium
	SITE_URL= $(BUN) run build
	$(BUN) scripts/e2e.ts
	$(BUN) scripts/static-test.ts
.PHONY: gate vae
vae: ## Install the pinned verification tooling in tmp
	@mkdir -p tmp/vae-runner
	@tar xzf vendor/defuss-vae-dc0f6b5.tar.gz -C tmp/vae-runner

gate: vae ## Verify sources and the built app with defuss-vae
	python3 tmp/vae-runner/plugin/scripts/vae.py verify --repo .
