# Huginn in VIGR 2.1

Tap the raven in the Great Hall, or tap Huginn in an active workout. The Daily briefing button opens your existing Raven report. Apple Health imports are still in Sanctuary.

## Local commands

Type a message. For voice input, tap the microphone, check what it heard and press the up arrow. Your browser may send audio to its speech provider. If the microphone is missing, use keyboard dictation. Local text commands work with the cached app offline.

- “Add chicken to dinner” followed by “200g cooked breast”
- “Add 500 ml water” or “I've had two pints of Guinness”
- “Repeat yesterday’s breakfast” uses all entries under First meal. Breakfast and lunch share this slot.
- “What can I eat tonight?” uses today's remaining macros and a small set of food estimates. Check portions and dietary needs yourself.
- “Start today's workout” or “I have 30 minutes” opens a workout or applies a Raid time budget. Use Raid mode to return to the full plan.
- “Log 80kg for 10 reps” applies to the next pending weighted set in your open workout. Check the exercise name first.
- “What did I bench last week?” searches completed workouts from the previous Monday to Sunday.
- “I slept seven hours”, “Log 8500 steps” and “Log my weight at 82.5 kg” set today's totals.
- “How am I progressing this month?”

Enter one item at a time. Review the food match, quantity and meal before confirming. Undo is available for the most recent unchanged assistant entry until reload or the next entry. Undo a set during the same session before logging more sets. Diary edits, workout controls and saved food suggestions are separate.

## Optional AI chat for a single owner

The static app has no API credentials. The included relay is a separate deployment. Only chat sends typed questions to this relay. It returns text and cannot write to the app. The relay sends the last two exchanges and your new question to the OpenAI API. The summary checkbox adds the figures shown for that message. Leave out private details you do not want to send. The relay requests storage be turned off. Provider retention policies still apply.

1. Create a private-use Cloudflare Worker and deploy the module in [huginn-worker.mjs](huginn-worker.mjs). The browser origin is restricted to https://dbs86.github.io. If you host elsewhere, change that origin in your deployment.
2. Set Worker secrets named `OPENAI_API_KEY` and `HUGINN_TOKEN`. Use a separate random token of at least 32 characters for the second secret, generated with a password manager. Never paste the OpenAI key into the VIGR interface, GitHub or chat. The optional `HUGINN_MODEL` variable selects a compatible Responses API model.
3. Configure usage alerts and endpoint rate limits before connecting. The API and hosting can incur charges. Keep the token private and rotate it if shared. For public access, replace the single token with individual sign-in and quotas.
4. Open the raven, tap AI chat, then enter the HTTPS Worker URL and the separate server token. Connection details stay in memory for this session. Disconnect or reload to clear chat and credentials.

[Cloudflare secrets](https://developers.cloudflare.com/workers/configuration/secrets/) · [OpenAI text API](https://developers.openai.com/api/docs/guides/text)
