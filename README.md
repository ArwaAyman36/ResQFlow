# ResQFlow

A web app that manages emergency reports (fire, accident, medical) and schedules them across three agencies (ambulance, fire, police) using CPU scheduling algorithms.

Plain HTML, CSS and JavaScript. No build step, no server, no libraries.

## Run it

Open `index.html` in a browser (Chrome, Edge, Firefox or Safari).

Data is saved in the browser's local storage, so reports stay after a refresh.

## Features

- Add, edit, delete and search reports; mark a report done with its actual time.
- Scheduling algorithms: FCFS, SJF, SRTF (SJF preemptive), Priority, Priority preemptive, Round Robin.
- Options: aging (priority rises while waiting) and context switch time.
- Each agency has its own teams and its own ready queue; when a report needs fire and ambulance, the ambulance queues once the fire team starts.
- Step-by-step simulation with a Gantt chart, event log, queues and team utilization.
- Comparison page: all algorithms side by side, ties shown when results are equal.
- Burst time prediction with exponential averaging (alpha = 0.5) learned from actual times.
- Arabic (right to left) and English; dark and light themes.

## Files

```
index.html          page structure
css/style.css       all styles (dark and light themes)
js/engine.js        scheduling engine (schedule, scheduleMulti)
js/app.js           the app: pages, simulation, charts
tests/engine.test.js  checks the engine against the reference dataset
```

## Test the engine

Needs Node.js:

```
node tests/engine.test.js
```
