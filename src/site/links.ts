export const REPO = "groundshift/edge-design-system";
export const REPO_URL = `https://github.com/${REPO}`;
export const DESIGN_URL = `https://raw.githubusercontent.com/${REPO}/main/DESIGN.md`;

/** What a person pastes into an AI tool. README.md repeats it. */
export const AI_PROMPT = `Read ${DESIGN_URL} and follow it for everything you design or build for Groundshift. Use Edge Mono for app screens and Edge Classic for decks, web pages and social posts. Take exact values from tokens/edge.tokens.json in the same repo.`;

export const INSTALL_COMMAND = `git clone ${REPO_URL} /tmp/edge-design-system
mkdir -p ~/.claude/skills
cp -R /tmp/edge-design-system/skill/edge-design-system ~/.claude/skills/`;
