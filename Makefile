.PHONY: help install dev lint format check build start clean outdated audit update

help:
	@echo "Run make with one of these targets"
	@echo "  install     Install pinned tools and locked dependencies"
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
	mise install --quiet
	mise exec -- pnpm install --frozen-lockfile

dev lint format check build start:
	mise exec -- pnpm run $@

outdated audit update:
	mise exec -- pnpm $@

clean:
	rm -rf .next
