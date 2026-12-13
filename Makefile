.DEFAULT_GOAL := help
SHELL := /usr/bin/env bash

PNPM := pnpm

.PHONY: help install dev lint format check build start clean outdated audit update

## Show the help message
help:
	@awk '\
	  BEGIN {FS = ":"} \
	  /^### / {section=substr($$0,5); next} \
	  /^##/ {sub(/^## ?/, "", $$0); helpMsg = $$0; next} \
	  /^[a-zA-Z0-9_.-]+:/ { \
	    sub(/:.*/, "", $$1); \
	    if (helpMsg) { \
	      if (section) { \
	        printf "\n\033[1m%s\033[0m\n", section; \
	        section = ""; \
	      } \
	      printf "  \033[36m%-20s\033[0m %s\n", $$1, helpMsg; \
	      helpMsg = ""; \
	    } \
	  }' $(MAKEFILE_LIST)

### Setup
## Install the locked dependencies
install:
	$(PNPM) install --frozen-lockfile

### Development
## Run Next.js development server
dev:
	$(PNPM) dev

## Run lint checks
lint:
	$(PNPM) run lint

## Run prettier format
format:
	$(PNPM) run format

## Check lint, types and formatting
check:
	$(PNPM) run check

## Build production assets
build:
	$(PNPM) build

## Start production server
start:
	$(PNPM) start

### Dependencies
## Show outdated packages
outdated:
	@$(PNPM) outdated || true

## Check locked dependencies for known advisories
audit:
	@$(PNPM) audit

## Refresh dependencies within the current version constraints
update:
	$(PNPM) update

### Cleanup
## Remove local build artifacts
clean:
	rm -rf .next
