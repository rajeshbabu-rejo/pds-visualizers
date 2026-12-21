# Unit I · Foundations

**Parallel & Distributed Systems Visualizers · 24TU06MIC7**  
Dr. C Rajesh Babu, Associate Professor, Woxsen University

[Open Unit I](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-I.html) · [Both units](README.md)

What happens between a click and a “Saved” message? Follow an attendance request through the browser, CPU and database, then see how quickly a team can produce 24 badges.

Open a lab and choose the scenario above the diagram. Use **Step** for one event or **Play** for the full run. All timings are simulated.

| Lab | What to watch | Try this |
| --- | --- | --- |
| [01 · The request journey](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-I.html#request) | Trace a save from the browser to the database and back. | Compare **Successful save** and **Failed save**. At which step do the database actions first differ? |
| [02 · Execution timelines](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-I.html#scheduling) | Two requests share one core while one waits for the database. | In **I/O overlap**, set **Database wait for A** to 6 ms. How long is the CPU idle after B finishes? |
| [03 · Processes & threads](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-I.html#threads) | Four threads compete for time on the available cores. | In **CPU cores**, change **Available CPU cores** from 2 to 4. How many threads wait after the first assignment in each run? |
| [04 · Shared memory](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-I.html#sharing) | Two threads read and update the same attendance count. | In **No lock**, pause after both reads. What value will the second thread write? |
| [05 · Networked servers](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-I.html#servers) | Two servers check separate lists across a network. | Compare **2 hosts · serial** and **2 hosts · parallel**. When does the second request leave in each run? |
| [06 · Messages & failures](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-I.html#failure) | The app and server each display a copy of the count. | Run **Reply lost** and **Crash before save**. What does the stored count show at each timeout? |
| [07 · Flynn’s classification](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-I.html#flynn) | Follow four numbers through a vector unit and then through four cores. | Compare **SIMD** and **MIMD**. How many distinct operations can you spot in each example? |
| [08 · CPU & GPU execution](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-I.html#hardware) | GPU time includes setup and data transfers. | In **End-to-end cost**, leave **Fixed setup** at 7 ms. What is the smallest **Batch size** where the GPU finishes first? |
| [09 · Dividing the work](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-I.html#decomposition) | Four workers share 24 badges, with setup time for every batch. | In **Batch size**, change **Badges per batch** from 6 to 8. Which worker, if any, gets no work? |
| [10 · Speedup & scaling](https://rajeshbabu-rejo.github.io/pds-visualizers/Unit-I.html#scaling) | Combining finished batches adds time to the job. | In **Speedup & efficiency**, set **Workers** to 6. How does speedup change as **Extra merge time** rises from 0 to 3 minutes? |
