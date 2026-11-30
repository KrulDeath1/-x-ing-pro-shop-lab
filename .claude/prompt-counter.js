// UserPromptSubmit hook: counts prompts per session. On every third prompt it
// tells Claude to finish the request, then hand the work to a fresh session
// with a short brief, so long histories don't keep getting re-sent.
const fs = require('fs');
const path = require('path');

const EVERY = 3;
const stateFile = path.join(__dirname, 'prompt-counts.local.json');

let input = '';
process.stdin.on('data', (c) => (input += c));
process.stdin.on('end', () => {
  let data = {};
  try { data = JSON.parse(input || '{}'); } catch {}
  const id = data.session_id || 'unknown';

  let state = {};
  try { state = JSON.parse(fs.readFileSync(stateFile, 'utf8')); } catch {}
  const count = (state[id] || 0) + 1;
  state[id] = count;
  // keep the file small: only the 50 most recent sessions
  const keys = Object.keys(state);
  if (keys.length > 50) for (const k of keys.slice(0, keys.length - 50)) delete state[k];
  try { fs.writeFileSync(stateFile, JSON.stringify(state)); } catch {}

  if (count % EVERY !== 0) return;

  const context =
    `Session rule set by the user: this is prompt ${count} in this session, so it is time to move to a fresh session to keep token use down. ` +
    `First, do this request in full as normal. Then, at the end of the turn, start a new session that continues the work: ` +
    `load mcp__ccd_session__start_session with ToolSearch if needed, then call it with initiation "user_asked", context "fresh", ` +
    `a short title, and a self-contained brief (the overall goal, what was done so far and where it stands, the files involved, ` +
    `decisions made, and the next steps). Point to files rather than pasting them. ` +
    `Commit nothing extra for this. Finish by telling the user, in one line with a link to the new session, that they should continue there.`;

  process.stdout.write(JSON.stringify({
    systemMessage: `Prompt ${count} in this session: Claude will hand off to a fresh session after this reply.`,
    hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: context },
  }));
});
