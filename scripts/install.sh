#!/usr/bin/env bash
set -euo pipefail

REPO="xxrenzhe/claude-design-skills"
BRANCH="main"
ALL_SKILLS=(
  "anti-slop-editorial"
  "saas-pricing-to-signup"
  "dark-devtool-catalog"
  "dual-width-verify"
  "safe-existing-repo-redesign"
  "url-to-design-tokens"
)

MODE="claude"
SELECTED=()
for arg in "$@"; do
  case "$arg" in
    --cursor) MODE="cursor" ;;
    --codex) MODE="codex" ;;
    *) SELECTED+=("$arg") ;;
  esac
done

if [ ${#SELECTED[@]} -eq 0 ]; then
  SELECTED=("${ALL_SKILLS[@]}")
fi

for skill in "${SELECTED[@]}"; do
  if [[ " ${ALL_SKILLS[*]} " != *" ${skill} "* ]]; then
    echo "There is no skill \"${skill}\". Known: ${ALL_SKILLS[*]}. Options: --cursor, --codex." >&2
    exit 1
  fi
done

for skill in "${SELECTED[@]}"; do
  url="https://raw.githubusercontent.com/${REPO}/${BRANCH}/skills/${skill}/SKILL.md"
  if [ "$MODE" = "cursor" ]; then
    mkdir -p ".cursor/rules"
    curl -fsSL "$url" -o ".cursor/rules/${skill}.mdc"
    echo "Installed .cursor/rules/${skill}.mdc"
  elif [ "$MODE" = "codex" ]; then
    mkdir -p ".agents/skills/${skill}"
    curl -fsSL "$url" -o ".agents/skills/${skill}/SKILL.md"
    echo "Installed .agents/skills/${skill}/SKILL.md"
  else
    mkdir -p ".claude/skills/${skill}"
    curl -fsSL "$url" -o ".claude/skills/${skill}/SKILL.md"
    echo "Installed .claude/skills/${skill}/SKILL.md"
  fi
done

echo ""
echo "Done! Need to extract tokens from any public site? Try https://kitfold.dev/extract"
