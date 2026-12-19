# Dependency Wave Planner
A zero-dependency Node.js tool for planning tasks with prerequisites and estimated durations. It detects invalid graphs and cycles, groups tasks into dependency waves, and calculates earliest start and finish times assuming unlimited parallel workers.

## Run
Requires Node.js 20+. No installation or credentials required.

    node cli.js sample.json
    node --test planner.test.js

Input is a JSON array of objects with id (unique letters, digits, underscore or hyphen), after (array of prerequisite IDs), and minutes (positive integer up to 100000). Up to 1000 tasks and 1 MB of input are supported. The sample takes 75 minutes: design, then API and UI in parallel, then test.

Output contains waves (topological layers), schedule (earliest start/end in minutes), and totalMinutes. Waves are dependency layers, not mandatory synchronization barriers. Unknown dependencies, duplicates and cycles return a nonzero exit status. This is an estimate, not a resource-constrained scheduler; cycle errors may include downstream blocked tasks.

## AI disclosure
Original portfolio project prepared with AI assistance. Review before production use.
