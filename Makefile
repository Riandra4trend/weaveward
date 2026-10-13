NPM := npm

.PHONY: help install dev build start content portfolio-export check lint format typecheck test test-content \
	test-browser test-ui test-cms-browser ci cf-build cf-preview cf-deploy cf-zone cf-bootstrap \
	db-migrate-local db-migrate-remote cms-setup indexnow

help: ## List the available targets
	@grep -E '^[a-zA-Z0-9_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-18s %s\n", $$1, $$2}'

install: ## Install dependencies from the lockfile
	$(NPM) ci

dev: ## Run the site locally on :3000
	$(NPM) run dev

build: ## Production Next.js build
	$(NPM) run build

start: ## Serve the production build on :3000
	$(NPM) run start

content: ## Regenerate src/content/generated.json from the Markdown sources
	$(NPM) run content

portfolio-export: ## Export the company portfolio PDF and standalone HTML
	$(NPM) run portfolio:export

check: ## Biome check (format and lint)
	$(NPM) run check

lint: ## Biome lint
	$(NPM) run lint

format: ## Biome format --write
	$(NPM) run format

typecheck: ## TypeScript, no emit
	$(NPM) run typecheck

test: ## Unit tests
	$(NPM) test

test-content: ## Audit internal links across the generated content
	$(NPM) run test:content

test-browser: ## Browser smoke checks against BASE_URL (default http://localhost:3000)
	$(NPM) run test:browser

test-ui: ## Accessibility and layout checks against BASE_URL
	$(NPM) run test:ui

test-cms-browser: ## Owner CMS browser checks against a local server
	$(NPM) run test:cms-browser

ci: check typecheck test test-content build ## Everything CI runs

cf-build: ## Build the Cloudflare Worker with OpenNext
	$(NPM) run build:cloudflare

cf-preview: ## Preview the Worker locally with Wrangler
	$(NPM) run preview:cloudflare

cf-deploy: ## Build and deploy the Worker to Cloudflare
	$(NPM) run deploy:cloudflare

cf-bootstrap: ## Plan (or with ARGS=--apply, create) the D1 database, migrations and Worker secrets after wrangler login
	$(NPM) run cloudflare:bootstrap -- $(ARGS)

cf-zone: ## Plan (or with ARGS=--apply, apply) the Cloudflare zone, AI crawler and email DNS settings
	$(NPM) run cloudflare:zone -- $(ARGS)

db-migrate-local: ## Apply D1 migrations to the local Wrangler database
	$(NPM) run db:migrate:local

db-migrate-remote: ## Apply D1 migrations to the remote D1 database
	$(NPM) run db:migrate:remote

cms-setup: ## Generate local owner CMS credentials
	$(NPM) run cms:setup

indexnow: ## Plan (or with ARGS=--apply, submit) every sitemap URL to IndexNow after a deploy
	$(NPM) run indexnow -- $(ARGS)
