.PHONY: help install dev lint format check build start clean outdated audit update

help:
	@echo "Run make with one of these targets"
	@echo "  install     Install locked dependencies"
	@echo "  dev         Run the site locally"
	@echo "  lint        Check the code with ESLint"
	@echo "  format      Format the code with Prettier"
	@echo "  check       Check linting, types and formatting"
	@echo "  build       Build the production site"
	@echo "  start       Serve the last build"
	@echo "  outdated    List available updates"
	@echo "  audit       Check for known vulnerabilities"
	@echo "  update      Update dependencies within their constraints"
	@echo "  clean       Remove the Next.js build"

install:
	pnpm install --frozen-lockfile

dev lint format check build start:
	pnpm run $@

outdated audit update:
	pnpm $@

clean:
	rm -rf .next
