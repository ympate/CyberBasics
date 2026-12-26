# CyberBasics

A beginner-friendly browser exercise about a suspicious sign-in. Decide how to verify the alert, respond to new evidence and communicate what happened. Replay the case to compare the consequences of different decisions.

## Run locally

Download and extract the repository. Open index.html in a browser with case.js beside it. No server, account or installation is needed. All events are fictional. Restarting or refreshing clears your choices.

## How it works

The prototype includes one case with three decisions per run and eight possible routes. The page renders the current step and keeps your choices in memory for a final debrief.

To contribute, edit case.js. Each step needs a source, event, prompt and options. Each option contains the button text, the next step ID and a feedback note. Use end to finish a route. Keep examples fictional and explain the reasoning in everyday language.

Run `node test.js` with Node.js to check for missing steps, cycles, unreachable steps and incorrect route lengths. Open the page and try both first choices before submitting changes.

## Future work

Add a second case, separate the case selector from the renderer and provide a way for authors to preview every path.
